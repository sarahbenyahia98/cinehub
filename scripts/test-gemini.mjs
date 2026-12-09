// Test rapide de Gemini : la clé, les modèles disponibles et le temps de réponse
// Lancer depuis le dossier cinehub avec :
//   node --env-file=.env scripts/test-gemini.mjs
// ou pour tester un autre modèle :
//   node --env-file=.env scripts/test-gemini.mjs gemini-2.5-flash
const key = process.env.GOOGLE_GENERATIVE_AI_API_KEY

if (!key) {
  console.error('GOOGLE_GENERATIVE_AI_API_KEY manque dans le fichier .env')
  process.exit(1)
}

// Sans argument : on teste en même temps les modèles utilisés par l'assistant (app/actions/ai.ts)
const models = process.argv[2]
  ? [process.argv[2]]
  : ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-2.5-flash-lite', 'gemini-3.8-flash']
const base = 'https://generativelanguage.googleapis.com/v1beta'
// La clé part dans un en-tête (jamais dans l'adresse) et n'est jamais affichée
const headers = { 'x-goog-api-key': key, 'Content-Type': 'application/json' }

async function step(label, fn) {
  const start = Date.now()
  const seconds = () => ((Date.now() - start) / 1000).toFixed(1)
  try {
    const result = await fn()
    console.log(`${label} : ${result} (${seconds()} s)`)
  } catch (error) {
    const cause = error.cause ? ` / ${error.cause.code ?? error.cause.message}` : ''
    console.log(`${label} : ÉCHEC après ${seconds()} s → ${error.name}: ${error.message}${cause}`)
  }
}

// 1. La clé fonctionne-t-elle ? Quels modèles « flash » sont disponibles ?
await step('1. Clé API', async () => {
  const response = await fetch(`${base}/models?pageSize=200`, { headers, signal: AbortSignal.timeout(20000) })
  const json = await response.json()
  if (!response.ok) return `HTTP ${response.status} ${json.error?.status ?? ''} ${json.error?.message ?? ''}`
  const names = (json.models ?? [])
    .map((m) => m.name.replace('models/', ''))
    .filter((n) => n.includes('flash') && !/tts|image|live|audio|embedding/.test(n))
  return `OK — modèles « flash » disponibles : ${names.join(', ')}`
})

// 2. Chaque modèle répond-il, et en combien de temps ? (testés en même temps, 30 s maximum)
await Promise.all(
  models.map((model) =>
    step(`2. Réponse de ${model}`, async () => {
      const response = await fetch(`${base}/models/${model}:generateContent`, {
        method: 'POST',
        headers,
        signal: AbortSignal.timeout(30000),
        body: JSON.stringify({ contents: [{ parts: [{ text: 'Réponds seulement par OK.' }] }] }),
      })
      const json = await response.json()
      if (!response.ok) return `HTTP ${response.status} ${json.error?.status ?? ''} ${json.error?.message ?? ''}`
      const text = json.candidates?.[0]?.content?.parts?.map((p) => p.text).join('').trim()
      return `OK — réponse : « ${text} »`
    })
  )
)

'use server'

import { generateObject, type LanguageModel } from 'ai'
import { google } from '@ai-sdk/google'
import { createOpenAICompatible } from '@ai-sdk/openai-compatible'
import { z } from 'zod'
import { connectDB } from '@/lib/db'
import { Movie } from '@/models/Movie'
import { getCurrentUser } from '@/lib/currentUser'

// Choix du modèle IA selon .env :
//   AI_PROVIDER=ollama  → IA locale sur le PC (Ollama, gratuit, sans clé)
//   sinon (par défaut)  → Google Gemini (pour le déploiement en ligne)
const useOllama = process.env.AI_PROVIDER === 'ollama'

function getOllamaModel(): LanguageModel {
  const ollama = createOpenAICompatible({
    name: 'ollama',
    // 127.0.0.1 plutôt que localhost : sous Windows, « localhost » peut viser l'IPv6 (::1) où Ollama n'écoute pas
    baseURL: process.env.OLLAMA_URL ?? 'http://127.0.0.1:11434/v1',
    supportsStructuredOutputs: true,
  })
  return ollama(process.env.OLLAMA_MODEL ?? 'llama3.2:3b')
}

// Modèles Gemini essayés dans l'ordre : si l'un est saturé ou trop lent, on passe au suivant.
// Les modèles « lite » sont plus rapides et moins demandés. GEMINI_MODEL (optionnel, dans .env) passe en premier.
const geminiModels = Array.from(
  new Set(
    [process.env.GEMINI_MODEL, 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-2.5-flash-lite'].filter(
      (name): name is string => !!name
    )
  )
)

// La forme de la réponse attendue de l'IA (Zod)
const recommendationSchema = z.object({
  recommendations: z.array(
    z.object({
      number: z.number(),
      reason: z.string(),
    })
  ),
})

// Envoie la demande à l'IA et renvoie sa réponse structurée
async function askAI(prompt: string) {
  if (useOllama) {
    const { object } = await generateObject({
      model: getOllamaModel(),
      maxRetries: 0,
      abortSignal: AbortSignal.timeout(60000),
      schema: recommendationSchema,
      prompt,
    })
    return object
  }

  let lastError: unknown
  for (const name of geminiModels) {
    try {
      const { object } = await generateObject({
        model: google(name),
        maxRetries: 0,
        // 20 secondes maximum par modèle, puis on essaie le suivant
        abortSignal: AbortSignal.timeout(20000),
        // Les modèles Gemini 3 « réfléchissent » avant de répondre : on demande une réflexion légère, plus rapide
        providerOptions: name.startsWith('gemini-3') ? { google: { thinkingConfig: { thinkingLevel: 'low' } } } : {},
        schema: recommendationSchema,
        prompt,
      })
      return object
    } catch (error) {
      console.error(`Gemini « ${name} » n'a pas répondu :`, describeError(error))
      lastError = error
    }
  }
  throw lastError
}

// Met un texte en minuscules, sans accents ni tirets : « Comédie » → « comedie », « Science-fiction » → « science fiction »
function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[-_]/g, ' ')
}

// Autres mots que l'utilisateur peut employer pour parler d'un genre
const synonyms: Record<string, string[]> = {
  'science fiction': ['sf', 'sci fi', 'futur', 'espace'],
  comedie: ['drole', 'rire', 'comique', 'marrant'],
  horreur: ['peur', 'effrayant', 'epouvante'],
  romance: ['romantique', 'amour', 'amoureux'],
  animation: ['anime', 'dessin anime'],
  policier: ['gangster', 'mafia', 'crime'],
  documentaire: ['docu', 'reel', 'histoire vraie'],
  fantastique: ['magie', 'magique', 'fantasy'],
}

// Vrai si la demande contient ce mot entier (au singulier ou au pluriel)
function hasWord(preferences: string, word: string) {
  const text = ` ${normalize(preferences).replace(/[^a-z0-9 ]/g, ' ')} `
  return text.includes(` ${word} `) || text.includes(` ${word}s `)
}

// Retourne les genres du catalogue cités dans la demande (ex. « un film d'action » → ['Action'])
function findGenres(preferences: string, genres: string[]) {
  return genres.filter((genre) => {
    const key = normalize(genre).trim()
    const words = [key, ...(synonyms[key] ?? [])]
    return words.some((word) => hasWord(preferences, word))
  })
}

// Pays cités dans la demande → début de la description des films (« Film tunisien. »)
const countries: Record<string, string[]> = {
  'film tunisien': ['tunisien', 'tunisienne', 'tunisie'],
  'film italien': ['italien', 'italienne', 'italie'],
  'film francais': ['francais', 'francaise', 'france'],
  'film britannique': ['britannique', 'anglais', 'anglaise', 'angleterre'],
  'film espagnol': ['espagnol', 'espagnole', 'espagne'],
}

function findCountries(preferences: string) {
  return Object.keys(countries).filter((prefix) => countries[prefix].some((word) => hasWord(preferences, word)))
}

type Recommendation = { movieId: string; title: string; reason: string }
type AssistantResult = { recommendations: Recommendation[]; error?: string }

async function fetchRecommendations(preferences: string): Promise<Recommendation[]> {
  const user = await getCurrentUser()

  if (!user) {
    throw new Error('Vous devez être connecté pour utiliser l’assistant')
  }

  if (!preferences.trim()) {
    throw new Error('Décrivez vos préférences')
  }

  await connectDB()
  const docs = await Movie.find()

  if (docs.length === 0) {
    return []
  }

  // Si la demande cite un genre ou un pays, on n'envoie à l'IA que ces films (liste plus courte, réponse plus précise)
  const allGenres: string[] = Array.from(new Set(docs.map((m) => String(m.genre).trim())))
  const wantedGenres = findGenres(preferences, allGenres).map((g) => normalize(g).trim())
  const wantedCountries = findCountries(preferences)

  let candidates = docs
  if (wantedGenres.length) {
    candidates = candidates.filter((m) => wantedGenres.includes(normalize(String(m.genre)).trim()))
  }
  if (wantedCountries.length) {
    candidates = candidates.filter((m) =>
      wantedCountries.some((prefix) => normalize(String(m.description)).startsWith(prefix))
    )
  }
  // Aucun film pour ce filtre : on laisse l'IA chercher dans tout le catalogue
  if (candidates.length === 0) {
    candidates = docs
  }

  // Chaque film reçoit un numéro court (1, 2, 3…) : un petit modèle le recopie sans erreur,
  // contrairement aux longs identifiants MongoDB
  const catalogue = candidates
    .map((m, i) => {
      const shortDescription = String(m.description).slice(0, 120)
      return `${i + 1}. ${m.title} | ${m.genre} | ${m.releaseYear} | ${m.duration} min | ${shortDescription}`
    })
    .join('\n')

  const object = await askAI(`Tu es l'assistant de CineHub, une plateforme de films.
Voici la demande de l'utilisateur : "${preferences}"

Voici les films disponibles (numéro. titre | genre | année | durée | résumé) :
${catalogue}

Choisis jusqu'à 3 films de cette liste qui correspondent le mieux à la demande.
Pour chaque film, donne son numéro exact et une courte justification en français.
Ne propose que des films de cette liste.`)

  // Sécurité : on ne garde que les numéros qui existent vraiment, et chaque film une seule fois
  const seen = new Set<number>()
  const results: Recommendation[] = []
  for (const rec of object.recommendations) {
    const movie = candidates[rec.number - 1]
    if (!movie || seen.has(rec.number)) continue
    seen.add(rec.number)
    results.push({ movieId: movie._id.toString(), title: movie.title, reason: rec.reason })
  }
  return results
}

// Rassemble le nom, le message et le code d'une erreur et de ses causes (l'erreur réseau est souvent cachée dans « cause »)
function describeError(error: unknown, depth = 0): string {
  if (!error || depth > 5) return ''
  if (typeof error !== 'object') return String(error)
  const e = error as { name?: string; message?: string; code?: string; cause?: unknown; errors?: unknown[] }
  const parts = [e.name, e.message, e.code, describeError(e.cause, depth + 1)]
  if (Array.isArray(e.errors)) parts.push(...e.errors.map((x) => describeError(x, depth + 1)))
  return parts.filter(Boolean).join(' ')
}

// Renvoie les recommandations, ou un message d'erreur clair pour la page
export async function getRecommendations(preferences: string): Promise<AssistantResult> {
  try {
    return { recommendations: await fetchRecommendations(preferences) }
  } catch (error) {
    console.error('AI ERROR:', error)

    const details = describeError(error)
    const message = error instanceof Error ? error.message : ''

    if (message.startsWith('Vous devez') || message.startsWith('Décrivez')) {
      return { recommendations: [], error: message }
    }
    if (useOllama && details.includes('ECONNREFUSED')) {
      return {
        recommendations: [],
        error: "L'IA locale (Ollama) ne répond pas. Vérifiez qu'Ollama est installé et lancé sur ce PC.",
      }
    }
    if (details.includes('TimeoutError') || details.includes('aborted')) {
      return { recommendations: [], error: "L'IA a mis trop de temps à répondre. Réessayez." }
    }
    return {
      recommendations: [],
      error: 'Le service IA est très sollicité en ce moment. Réessayez dans quelques instants.',
    }
  }
}

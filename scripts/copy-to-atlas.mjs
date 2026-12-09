// Copie toutes les données de la base locale (MONGODB_URI_LOCAL) vers MongoDB Atlas (MONGODB_URI)
// Lancer depuis le dossier cinehub avec :
//   node --env-file=.env scripts/copy-to-atlas.mjs
import mongoose from 'mongoose'

const localUri = process.env.MONGODB_URI_LOCAL
const atlasUri = process.env.MONGODB_URI

if (!localUri || !atlasUri) {
  console.error('Il faut MONGODB_URI_LOCAL (base locale) et MONGODB_URI (Atlas) dans le fichier .env')
  process.exit(1)
}

if (atlasUri.includes('<db_password>')) {
  console.error('Remplace <db_password> par le mot de passe de l’utilisateur Atlas dans le fichier .env')
  process.exit(1)
}

// Deux connexions séparées : une vers la base locale, une vers Atlas
const local = await mongoose.createConnection(localUri).asPromise()
const atlas = await mongoose.createConnection(atlasUri).asPromise()

console.log(`Copie de « ${local.name} » (local) vers « ${atlas.name} » (Atlas)\n`)

const collections = await local.db.listCollections({}, { nameOnly: true }).toArray()

for (const { name } of collections) {
  if (name.startsWith('system.')) continue

  const target = atlas.db.collection(name)

  // On copie les documents tels quels (mêmes _id), donc les liens entre films, avis et favoris restent valides
  const docs = await local.db.collection(name).find().toArray()

  // Sécurité : on ne touche pas aux documents déjà présents dans Atlas, on ajoute seulement ceux qui manquent
  const existingIds = new Set((await target.distinct('_id')).map((id) => id.toString()))
  const missing = docs.filter((doc) => !existingIds.has(doc._id.toString()))

  let copied = 0
  if (missing.length > 0) {
    try {
      const result = await target.insertMany(missing, { ordered: false })
      copied = result.insertedCount
    } catch (error) {
      // Par exemple : un compte avec le même e-mail existe déjà dans Atlas
      copied = error.insertedCount ?? error.result?.insertedCount ?? 0
      console.log(`  ! ${name} : ${missing.length - copied} document(s) non copié(s) (déjà présents)`)
    }
  }
  console.log(`- ${name} : ${copied} document(s) copié(s), ${docs.length - missing.length} déjà dans Atlas`)
}

await local.close()
await atlas.close()

console.log('\nCopie terminée.')

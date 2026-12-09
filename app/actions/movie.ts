'use server'

import { redirect } from 'next/navigation'
import { connectDB } from '@/lib/db'
import { Movie } from '@/models/Movie'
import { getCurrentUser } from '@/lib/currentUser'
import { Review } from '@/models/Review'
import { User } from '@/models/User'

// Affiche : l'URL donnée si elle est valide (http/https), sinon une image automatique avec le titre
function buildPoster(rawUrl: string | undefined, title: string) {
  const url = rawUrl?.trim()

  if (url) {
    let parsed: URL
    try {
      parsed = new URL(url)
    } catch {
      throw new Error("L'URL de l'affiche n'est pas valide")
    }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      throw new Error("L'URL de l'affiche doit commencer par http:// ou https://")
    }
    return parsed.toString()
  }

  return `https://placehold.co/300x450?text=${encodeURIComponent(title)}`
}

export async function createMovie(formData: FormData) {
  const user = await getCurrentUser()

  if (!user) {
    throw new Error('Vous devez être connecté pour ajouter un film')
  }

  await connectDB()

  const title = formData.get('title')?.toString().trim()
  const description = formData.get('description')?.toString()
  const genre = formData.get('genre')?.toString()
  const releaseYear = Number(formData.get('releaseYear'))
  const director = formData.get('director')?.toString()
  const duration = Number(formData.get('duration'))

  if (!title || !description || !genre || !director || !releaseYear || !duration) {
    throw new Error('Tous les champs sont requis')
  }

  const poster = buildPoster(formData.get('poster')?.toString(), title)

  await Movie.create({ title, poster, description, genre, releaseYear, director, duration, owner: user._id })

  console.log('Nouveau film ajouté :', title)

  redirect('/')
}

export async function updateMovie(formData: FormData) {
  const user = await getCurrentUser()

  if (!user) {
    throw new Error('Vous devez être connecté')
  }

  await connectDB()

  const id = formData.get('id')?.toString()
  const title = formData.get('title')?.toString().trim()
  const description = formData.get('description')?.toString()
  const genre = formData.get('genre')?.toString()
  const releaseYear = Number(formData.get('releaseYear'))
  const director = formData.get('director')?.toString()
  const duration = Number(formData.get('duration'))

  if (!id || !title || !description || !genre || !director || !releaseYear || !duration) {
    throw new Error('Tous les champs sont requis')
  }

  const movie = await Movie.findById(id)

  if (!movie) {
    throw new Error('Film introuvable')
  }

  if (movie.owner.toString() !== user._id.toString()) {
    throw new Error('Vous ne pouvez modifier que vos propres films')
  }

  const poster = buildPoster(formData.get('poster')?.toString(), title)

  await Movie.findByIdAndUpdate(id, { title, poster, description, genre, releaseYear, director, duration })

  console.log('Film modifié :', title)

  redirect(`/movies/${id}`)
}

export async function deleteMovie(formData: FormData) {
  const id = formData.get('id')?.toString()

  if (!id) {
    throw new Error('Film introuvable')
  }

  const user = await getCurrentUser()

  if (!user) {
    throw new Error('Vous devez être connecté')
  }

  await connectDB()

  const movie = await Movie.findById(id)

  if (!movie) {
    throw new Error('Film introuvable')
  }

  if (movie.owner.toString() !== user._id.toString()) {
    throw new Error('Vous ne pouvez supprimer que vos propres films')
  }

  await Movie.findByIdAndDelete(id)
  await Review.deleteMany({ movie: id })
  await User.updateMany({}, { $pull: { favorites: id } })

  console.log('Film supprimé :', id)

  redirect('/')
}

'use server'

import mongoose from 'mongoose'
import { redirect } from 'next/navigation'
import { connectDB } from '@/lib/db'
import { Review } from '@/models/Review'
import { getCurrentUser } from '@/lib/currentUser'
import { Movie } from '@/models/Movie'

export async function addReview(formData: FormData) {
  const user = await getCurrentUser()

  if (!user) {
    throw new Error('Vous devez être connecté pour laisser un avis')
  }

  await connectDB()

  const movieId = formData.get('movieId')?.toString()
  const rating = Number(formData.get('rating'))
  const comment = formData.get('comment')?.toString()

  if (!movieId || !comment || rating < 1 || rating > 5) {
    throw new Error('Note (1 à 5) et commentaire requis')
  }

  const existingReview = await Review.findOne({ movie: movieId, user: user._id })

  if (existingReview) {
    throw new Error('Vous avez déjà donné votre avis sur ce film')
  }

  await Review.create({
    movie: movieId,
    user: user._id,
    userName: user.name,
    rating,
    comment,
  })
  const reviews = await Review.find({ movie: movieId })
  const total = reviews.reduce((sum, r) => sum + r.rating, 0)
  const average = Math.round((total / reviews.length) * 10) / 10

  await Movie.findByIdAndUpdate(movieId, { averageRating: average })

  console.log('Nouvel avis de', user.name)

  redirect(`/movies/${movieId}`)
}

export async function addReply(formData: FormData) {
  const user = await getCurrentUser()

  if (!user) {
    throw new Error('Vous devez être connecté pour répondre')
  }

  await connectDB()

  const reviewId = formData.get('reviewId')?.toString()
  const comment = formData.get('comment')?.toString().trim()

  if (!reviewId || !mongoose.isValidObjectId(reviewId)) {
    throw new Error('Avis introuvable')
  }

  if (!comment) {
    throw new Error('La réponse ne peut pas être vide')
  }

  if (comment.length > 500) {
    throw new Error('La réponse ne doit pas dépasser 500 caractères')
  }

  const review = await Review.findByIdAndUpdate(reviewId, {
    $push: { replies: { user: user._id, userName: user.name, comment } },
  })

  if (!review) {
    throw new Error('Avis introuvable')
  }

  console.log('Nouvelle réponse de', user.name)

  redirect(`/movies/${review.movie}`)
}

export async function deleteReply(formData: FormData) {
  const user = await getCurrentUser()

  if (!user) {
    throw new Error('Vous devez être connecté')
  }

  await connectDB()

  const reviewId = formData.get('reviewId')?.toString()
  const replyId = formData.get('replyId')?.toString()

  if (!reviewId || !replyId || !mongoose.isValidObjectId(reviewId) || !mongoose.isValidObjectId(replyId)) {
    throw new Error('Réponse introuvable')
  }

  // On ne supprime la réponse que si elle appartient à l'utilisateur connecté
  const review = await Review.findOneAndUpdate(
    { _id: reviewId, replies: { $elemMatch: { _id: replyId, user: user._id } } },
    { $pull: { replies: { _id: replyId } } }
  )

  if (!review) {
    throw new Error('Vous ne pouvez supprimer que vos propres réponses')
  }

  console.log('Réponse supprimée par', user.name)

  redirect(`/movies/${review.movie}`)
}

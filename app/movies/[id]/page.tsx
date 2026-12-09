import mongoose from 'mongoose'
import { connectDB } from '@/lib/db'
import { Movie } from '@/models/Movie'
import MovieActions from '@/components/MovieActions'
import PosterImage from '@/components/PosterImage'
import BackLink from '@/components/BackLink'
import { getCurrentUser } from '@/lib/currentUser'
import { Review } from '@/models/Review'
import ReviewForm from '@/components/ReviewForm'
import ReplyForm from '@/components/ReplyForm'
import { deleteReply } from '@/app/actions/review'
import { toggleFavorite } from '@/app/actions/favorite'
import SubmitButton from '@/components/SubmitButton'

export default async function MovieDetail({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  if (!mongoose.isValidObjectId(id)) {
    return <p className="card muted">Film introuvable.</p>
  }

  await connectDB()
  const movie = await Movie.findById(id)

  if (!movie) {
    return <p className="card muted">Film introuvable.</p>
  }

  const user = await getCurrentUser()
  const isOwner = user && movie.owner?.toString() === user._id.toString()

  const alreadyReviewed = user
    ? await Review.findOne({ movie: id, user: user._id })
    : null

  const isFavorite = user?.favorites?.some(
    (fav: { toString: () => string }) => fav.toString() === id
  )

  const reviews = await Review.find({ movie: id }).sort({ createdAt: -1 })

  return (
    <div>
      <BackLink />

      {/* Deux colonnes : affiche à gauche, informations à droite */}
      <div className="grid gap-8 md:grid-cols-[18rem_minmax(0,1fr)]">
        <div className="mx-auto w-full max-w-xs md:sticky md:top-24 md:self-start">
          <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
            <PosterImage src={movie.poster} title={movie.title} />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <span className="chip">{movie.genre}</span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{movie.title}</h1>
            <div className="mt-3 flex items-center gap-2">
              <span className="rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-800">⭐ {movie.averageRating} / 5</span>
              <span className="text-sm text-slate-500">{reviews.length} avis</span>
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-slate-100 px-4 py-3">
              <dt className="text-xs font-medium text-slate-500">Année</dt>
              <dd className="mt-1 font-semibold text-slate-900">{movie.releaseYear}</dd>
            </div>
            <div className="rounded-xl bg-slate-100 px-4 py-3">
              <dt className="text-xs font-medium text-slate-500">Durée</dt>
              <dd className="mt-1 font-semibold text-slate-900">{movie.duration} min</dd>
            </div>
            <div className="rounded-xl bg-slate-100 px-4 py-3">
              <dt className="text-xs font-medium text-slate-500">Réalisateur</dt>
              <dd className="mt-1 truncate font-semibold text-slate-900">{movie.director}</dd>
            </div>
          </dl>

          <div>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">Synopsis</h2>
            <p className="leading-relaxed text-slate-700">{movie.description}</p>
          </div>

          {(user || isOwner) && (
            <div className="flex flex-wrap gap-2 border-t border-slate-200 pt-6">
              {user && (
                <form action={toggleFavorite}>
                  <input type="hidden" name="movieId" value={id} />
                  <SubmitButton
                    label={isFavorite ? '💔 Retirer des favoris' : '❤️ Ajouter aux favoris'}
                  />
                </form>
              )}
              {isOwner && <MovieActions id={id} />}
            </div>
          )}
        </div>
      </div>

      {/* Avis et réponses sous les deux colonnes */}
      <section className="mt-12 max-w-3xl">
        <h2 className="mb-4 text-2xl font-bold tracking-tight text-slate-900">
          Avis <span className="text-base font-medium text-slate-500">({reviews.length})</span>
        </h2>

        {!user ? (
          <p className="card muted">Connectez-vous pour laisser un avis.</p>
        ) : alreadyReviewed ? (
          <p className="card muted">Vous avez déjà donné votre avis sur ce film.</p>
        ) : (
          <ReviewForm movieId={id} />
        )}

        <div className="mt-6 flex flex-col gap-3">
          {reviews.length === 0 ? (
            <p className="muted">Aucun avis pour le moment.</p>
          ) : (
            reviews.map((review) => (
              <div key={review._id.toString()} className="card">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-soft font-semibold text-gold">
                      {review.userName?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{review.userName}</p>
                      <p className="text-xs text-slate-500">{review.createdAt.toLocaleDateString('fr-FR')}</p>
                    </div>
                  </div>
                  <p className="text-sm">{'⭐'.repeat(review.rating)}</p>
                </div>
                <p className="mt-3 text-slate-700">{review.comment}</p>

                {review.replies?.length > 0 && (
                  <div className="mt-4 flex flex-col gap-2 border-l-2 border-slate-200 pl-4">
                    {review.replies.map(
                      (reply: { _id: { toString: () => string }; user: { toString: () => string }; userName: string; comment: string; createdAt: Date }) => (
                        <div key={reply._id.toString()} className="rounded-xl bg-slate-50 px-3 py-2">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-slate-800">↳ {reply.userName}</p>
                            {user && reply.user.toString() === user._id.toString() && (
                              <form action={deleteReply}>
                                <input type="hidden" name="reviewId" value={review._id.toString()} />
                                <input type="hidden" name="replyId" value={reply._id.toString()} />
                                <button className="text-xs text-slate-500 hover:text-red-700">Supprimer</button>
                              </form>
                            )}
                          </div>
                          <p className="mt-1 text-sm text-slate-700">{reply.comment}</p>
                          <p className="mt-1 text-xs text-slate-500">
                            {reply.createdAt.toLocaleDateString('fr-FR')}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                )}

                {user && <ReplyForm reviewId={review._id.toString()} />}
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  )
}

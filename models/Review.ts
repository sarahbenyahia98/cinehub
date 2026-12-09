import mongoose, { Schema, models } from 'mongoose'

// Une réponse à un avis (stockée directement dans l'avis)
const ReplySchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  userName: { type: String, required: true },
  comment: { type: String, required: true, maxlength: 500 },
  createdAt: { type: Date, default: Date.now },
})

const ReviewSchema = new Schema({
  movie: { type: Schema.Types.ObjectId, ref: 'Movie', required: true },
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  userName: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  replies: { type: [ReplySchema], default: [] },
  createdAt: { type: Date, default: Date.now },
})

// En développement, un ancien modèle (sans « replies ») peut rester en mémoire : on le remplace
if (models.Review && !models.Review.schema.path('replies')) {
  mongoose.deleteModel('Review')
}

export const Review = models.Review || mongoose.model('Review', ReviewSchema)

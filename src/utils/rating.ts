import type { Restaurant } from "../models/SharedModels";

export function getAverageRating(reviews: Restaurant["reviews"]) {
  if (!reviews.length) return 0;
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
}

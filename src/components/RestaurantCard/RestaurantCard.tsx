import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { StarRating } from "../StarRating/StarRating";
import { getAverageRating } from "../../utils/rating";
import type { Restaurant } from "../../models/SharedModels";
import { Routes } from "../../routes/routes";

type RestaurantCardProps = {
  restaurant: Restaurant;
};

export const RestaurantCard: React.FC<RestaurantCardProps> = ({
  restaurant: { id, name, imageUrl, cuisine, priceRange, reviews, location },
}: RestaurantCardProps) => {
  const avg = getAverageRating(reviews);
  const count = reviews.length;

  const titleId = `restaurant-title-${id}`;
  const descId = `restaurant-desc-${id}`;

  const reviewsText =
    count === 0
      ? "No reviews"
      : `${count} ${count === 1 ? "review" : "reviews"}`;

  const ratingText =
    count === 0
      ? "No ratings yet"
      : `Average rating ${avg.toFixed(1)} out of 5`;

  return (
    <Link
      to={Routes.restaurantDetails(id)}
      aria-labelledby={titleId}
      aria-describedby={descId}
      className="group block overflow-hidden rounded-2xl border border-black/5 bg-cards shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-black/5">
        <img
          src={imageUrl}
          alt={name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>

      <div className="p-4">
        <div className="flex justify-between gap-3">
          <div className="min-w-0">
            <h3
              id={titleId}
              className="truncate text-base font-semibold text-slate-900"
            >
              {name}
            </h3>
            <span className="mt-1 inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium">
              {cuisine}
            </span>
          </div>

          <div className="text-sm font-semibold">{priceRange}</div>
        </div>

        <p id={descId} className="sr-only">
          Cuisine {cuisine}. Price {priceRange}. {ratingText}. {reviewsText}.
          Location {location.neighborhood}, {location.address}.
        </p>

        <div className="mt-3 flex items-center gap-2">
          <StarRating rating={avg} aria-hidden />
          <span className="text-sm font-medium text-slate-900">
            {avg.toFixed(1)}
          </span>
          <span className="text-sm text-slate-500">
            (
            {count === 0
              ? "No reviews"
              : `${count} ${count === 1 ? "review" : "reviews"}`}
            )
          </span>
        </div>

        <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
          <MapPin className="h-4 w-4" />
          <span className="truncate">
            {location.neighborhood}, {location.address}
          </span>
        </div>
      </div>
    </Link>
  );
};

import { Star } from "lucide-react";

type StarRatingProps = {
  rating: number;
};

export const StarRating = ({ rating }: StarRatingProps) => {
  const rounded = Math.round(rating);
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          strokeWidth={1.5}
          className={`
            w-4 h-4
            ${i < rounded ? "fill-yellow-500 stroke-yellow-500" : "fill-none stroke-gray-400"}
          `}
        />
      ))}
    </div>
  );
};

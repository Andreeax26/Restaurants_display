import { useMemo } from "react";
import { ReviewCard } from "./ReviewCard";
import type { Review } from "../models/SharedModels";

type ReviewsListProps = {
  reviews: Review[];
};

export const ReviewsList = ({ reviews }: ReviewsListProps) => {
  const sortedReviews = useMemo(() => {
    return [...reviews].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [reviews]);

  const reviewCount = reviews.length;

  return (
    <section className="mt-10 mb-12 px-4 md:px-0">
      <div className="mb-6 flex items-center justify-between">
        <div className="text-2xl font-bold role=heading aria-level={2}">
          Reviews{" "}
          <span className="sr-only">
            {`Total number of reviews: ${reviewCount}`}
          </span>
        </div>
      </div>

      {sortedReviews.length === 0 ? (
        <div className="rounded-lg border border-gray-300 bg-gray-50 p-10 text-center">
          No reviews yet. Be the first to share your experience!
        </div>
      ) : (
        <div className="max-h-[550px] overflow-y-auto space-y-8 pr-2">
          {sortedReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      )}
    </section>
  );
};

import { useState } from "react";
import { StarRating } from "./StarRating/StarRating";
import type { Review } from "./../models/SharedModels";
import { Avatar } from "./ReviewAvatar";

export const ReviewCard = ({ review }: { review: Review }) => {
  const { user, rating, comment, createdAt } = review;
  const [expanded, setExpanded] = useState(false);

  const isLong = comment.trim().length > 120;

  return (
    <div className="mb-8 bg-cards rounded-xl shadow-sm border border-gray-200">
      <div className="p-5 md:p-6">
        <div className="flex gap-4">
          <div className="shrink-0">
            <Avatar name={user.name} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-medium text-gray-900">{user.name}</span>
              <StarRating rating={rating} />
              <span className="text-sm text-gray-500">
                {new Intl.DateTimeFormat("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                }).format(new Date(createdAt))}
              </span>
            </div>

            <p
              className={`text-gray-700 min-h-[3rem] ${
                expanded ? "" : "line-clamp-2"
              }`}
            >
              {comment}
            </p>

            <div className="mt-2 min-h-[1.25rem]">
              {isLong ? (
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  className="text-orange-600 font-medium hover:text-orange-700 text-sm"
                >
                  {expanded ? "see less" : "see more"}
                </button>
              ) : (
                <span className="invisible text-sm">see more</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

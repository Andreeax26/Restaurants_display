import { useState } from "react";
import { Star } from "lucide-react";

export const ReviewForm = () => {
  const MAX_REVIEW_LENGTH = 500;

  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");

  const [nameError, setNameError] = useState("");
  const [ratingError, setRatingError] = useState("");
  const [reviewError, setReviewError] = useState("");

  const [showSuccess, setShowSuccess] = useState(false);

  const validate = () => {
    let ok = true;

    setNameError("");
    setRatingError("");
    setReviewError("");

    if (!name.trim()) {
      setNameError("Name is required");
      ok = false;
    }

    if (rating === 0) {
      setRatingError("Please select a rating");
      ok = false;
    }

    if (!review.trim()) {
      setReviewError("Please write a few words");
      ok = false;
    }

    return ok;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = validate();
    if (!isValid) return;

    setName("");
    setRating(0);
    setReview("");

    setShowSuccess(true);

    setTimeout(() => setShowSuccess(false), 4000);
  };

  return (
    <section className="mt-10 mb-14 px-4">
      <div className="mx-auto max-w-md rounded-2xl border border-gray-200 bg-[#fbf7f3] p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900">Write a Review</h2>

        {showSuccess && (
          <div className="mt-4 rounded-md border border-green-200 bg-green-50 px-4 py-2 text-sm text-green-800">
            Thank you! Your review has been submitted.
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Your Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (nameError) setNameError("");
              }}
              placeholder="Enter your name"
              className={`w-full rounded-md border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 ${
                nameError ? "border-red-500" : "border-gray-300"
              }`}
            />
            {nameError && (
              <p className="mt-1 text-sm text-red-600">{nameError}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Rating
            </label>

            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    setRating(value);
                    if (ratingError) setRatingError("");
                  }}
                  className="rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  aria-label={`${value} star`}
                >
                  <Star
                    className={`h-7 w-7 ${
                      value <= rating
                        ? "fill-yellow-500 stroke-yellow-500"
                        : "stroke-gray-400 hover:stroke-yellow-400"
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
              ))}
            </div>

            {ratingError && (
              <p className="mt-1 text-sm text-red-600">{ratingError}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="review"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Your Review
            </label>

            <textarea
              id="review"
              rows={4}
              value={review}
              maxLength={MAX_REVIEW_LENGTH}
              onChange={(e) => {
                setReview(e.target.value);
                if (reviewError) setReviewError("");
              }}
              placeholder="Share your experience at this restaurant..."
              className={`w-full rounded-md border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none ${
                reviewError ? "border-red-500" : "border-gray-300"
              }`}
            />

            <div className="mt-1 flex justify-between">
              {reviewError ? (
                <p className="text-sm text-red-600">{reviewError}</p>
              ) : (
                <span />
              )}

              <span className="text-xs text-gray-500">
                {review.length} / {MAX_REVIEW_LENGTH}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-orange-600 py-3 text-sm font-medium text-white hover:bg-orange-700 transition-colors"
          >
            Submit Review
          </button>
        </form>
      </div>
    </section>
  );
};

export default ReviewForm;

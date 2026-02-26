import { useState } from "react";
import { Star } from "lucide-react";

const MAX_REVIEW_LENGTH = 500;

const validate = (name: string, rating: number, review: string) => {
  const e: { name?: string; rating?: string; review?: string } = {};
  if (!name.trim()) e.name = "Name is required";
  if (rating <= 0) e.rating = "Please select a rating";
  if (!review.trim()) e.review = "Please write a few words";
  return e;
};

const ReviewForm = () => {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const errors = validate(name, rating, review);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const submitErrors = validate(name, rating, review);
    if (submitErrors.name || submitErrors.rating || submitErrors.review) return;

    setName("");
    setRating(0);
    setReview("");
    setSubmitted(false);

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 4000);
  };

  return (
    <section className="mt-10 mb-14 px-4">
      <div className="mx-auto max-w-md rounded-2xl border border-gray-200 bg-[#fbf7f3] p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900">Write a Review</h2>

        <p
          className={`text-sm transition-opacity pt-2 ${
            showSuccess
              ? "text-green-700 opacity-100"
              : "text-transparent opacity-0"
          }`}
        >
          Thank you! Your review has been submitted.
        </p>

        <form onSubmit={handleSubmit} className="mt-3">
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
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className={`w-full rounded-md border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 ${
                submitted && errors.name ? "border-red-500" : "border-gray-300"
              }`}
            />

            <p className="mt-1 min-h-[20px] py-2 text-sm text-red-600">
              {submitted && errors.name}
            </p>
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
                  onClick={() => setRating(value)}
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

            <p className="mt-1 min-h-[20px] py-2 text-sm text-red-600">
              {submitted ? (errors.rating ?? "") : ""}
            </p>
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
              onChange={(e) => setReview(e.target.value)}
              placeholder="Share your experience at this restaurant..."
              className={`w-full rounded-md border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none ${
                submitted && errors.review
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
            />

            <div className="mt-1 py-2 flex items-center justify-between">
              <p className="min-h-[20px] text-sm text-red-600">
                {submitted && errors.review}
              </p>
              {review.length === MAX_REVIEW_LENGTH && (
                <p className="text-sm text-yellow-600">
                  Maximum length reached!
                </p>
              )}
              <p className="text-xs text-gray-500">
                {review.length} / {MAX_REVIEW_LENGTH}
              </p>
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

import { useState, useEffect, useRef } from "react";
import { Star } from "lucide-react";
import type { Review } from "../models/SharedModels";

const MAX_REVIEW_LENGTH = 500;

const validate = (name: string, rating: number, review: string) => {
  const errors: { name?: string; rating?: string; review?: string } = {};
  if (!name.trim()) errors.name = "Name is required";
  if (rating <= 0) errors.rating = "Please select a rating";
  if (!review.trim()) errors.review = "Please write a few words";
  return errors;
};

type ReviewFormValues = {
  name: string;
  rating: number;
  review: string;
};

type ReviewFormSubmissionState = {
  hasAttemptedSubmit: boolean;
  isSubmitting: boolean;
  isSuccessMessageVisible: boolean;
  submissionErrorMessage: string | null;
};

type ReviewFormProps = {
  restaurantId: string;
  onReviewCreated: (review: Review) => void;
};

const ReviewForm = ({ restaurantId, onReviewCreated }: ReviewFormProps) => {
  const [reviewFormValues, setReviewFormValues] = useState<ReviewFormValues>({
    name: "",
    rating: 0,
    review: "",
  });

  const [reviewFormSubmissionState, setReviewFormSubmissionState] =
    useState<ReviewFormSubmissionState>({
      hasAttemptedSubmit: false,
      isSubmitting: false,
      isSuccessMessageVisible: false,
      submissionErrorMessage: null,
    });

  const successMessageTimeoutId = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (successMessageTimeoutId.current !== null) {
        window.clearTimeout(successMessageTimeoutId.current);
      }
    };
  }, []);

  const validationErrors = validate(
    reviewFormValues.name,
    reviewFormValues.rating,
    reviewFormValues.review
  );

  const isFormValid =
    !validationErrors.name &&
    !validationErrors.rating &&
    !validationErrors.review;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    setReviewFormSubmissionState((previousState) => ({
      ...previousState,
      hasAttemptedSubmit: true,
      submissionErrorMessage: null,
    }));

    if (!isFormValid) return;

    setReviewFormSubmissionState((previousState) => ({
      ...previousState,
      isSubmitting: true,
    }));

    try {
      const response = await fetch(
        `http://localhost:8055/restaurant/${restaurantId}/reviews`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: reviewFormValues.name.trim(),
            rating: reviewFormValues.rating,
            review: reviewFormValues.review.trim(),
          }),
        }
      );

      if (!response.ok) {
        const responseBody = await response.json().catch(() => null);
        const messageFromServer =
          typeof responseBody?.error === "string" ? responseBody.error : null;

        throw new Error(messageFromServer ?? "Failed to submit review");
      }

      const createdReview = await response.json();
      onReviewCreated(createdReview);

      setReviewFormValues({ name: "", rating: 0, review: "" });

      setReviewFormSubmissionState((previousState) => ({
        ...previousState,
        hasAttemptedSubmit: false,
        isSuccessMessageVisible: true,
      }));

      if (successMessageTimeoutId.current !== null) {
        window.clearTimeout(successMessageTimeoutId.current);
      }

      successMessageTimeoutId.current = window.setTimeout(() => {
        setReviewFormSubmissionState((previousState) => ({
          ...previousState,
          isSuccessMessageVisible: false,
        }));
      }, 4000);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong";

      setReviewFormSubmissionState((previousState) => ({
        ...previousState,
        submissionErrorMessage: message,
      }));
    } finally {
      setReviewFormSubmissionState((previousState) => ({
        ...previousState,
        isSubmitting: false,
      }));
    }
  };

  return (
    <section className="px-4">
      <div className="max-w-md rounded-2xl border border-gray-200 bg-cards p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900">Write a Review</h2>

        <p
          className={`text-sm transition-opacity pt-2 ${
            reviewFormSubmissionState.isSuccessMessageVisible
              ? "text-green-700 opacity-100"
              : "text-transparent opacity-0"
          }`}
        >
          Thank you! Your review has been submitted.
        </p>

        {reviewFormSubmissionState.submissionErrorMessage && (
          <p className="mt-2 text-sm text-red-700">
            {reviewFormSubmissionState.submissionErrorMessage}
          </p>
        )}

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
              value={reviewFormValues.name}
              onChange={(event) =>
                setReviewFormValues((previousValues) => ({
                  ...previousValues,
                  name: event.target.value,
                }))
              }
              placeholder="Enter your name"
              className={`w-full rounded-md border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 ${
                reviewFormSubmissionState.hasAttemptedSubmit &&
                validationErrors.name
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
            />

            <p className="mt-1 min-h-[20px] py-2 text-sm text-red-600">
              {reviewFormSubmissionState.hasAttemptedSubmit &&
                validationErrors.name}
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
                  onClick={() =>
                    setReviewFormValues((previousValues) => ({
                      ...previousValues,
                      rating: value,
                    }))
                  }
                  className="rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  aria-label={`${value} star`}
                >
                  <Star
                    className={`h-7 w-7 ${
                      value <= reviewFormValues.rating
                        ? "fill-yellow-500 stroke-yellow-500"
                        : "stroke-gray-400 hover:stroke-yellow-400"
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
              ))}
            </div>

            <p className="mt-1 min-h-[20px] py-2 text-sm text-red-600">
              {reviewFormSubmissionState.hasAttemptedSubmit
                ? (validationErrors.rating ?? "")
                : ""}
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
              value={reviewFormValues.review}
              maxLength={MAX_REVIEW_LENGTH}
              onChange={(event) =>
                setReviewFormValues((previousValues) => ({
                  ...previousValues,
                  review: event.target.value,
                }))
              }
              placeholder="Share your experience at this restaurant..."
              className={`w-full rounded-md border bg-white px-3 py-2 text-sm  overflow-hidden focus:outline-none focus:border-orange-500 ${
                reviewFormSubmissionState.hasAttemptedSubmit &&
                validationErrors.review
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
            />

            <div className="mt-1 py-2 flex items-center justify-between">
              <p className="min-h-[20px] text-sm text-red-600">
                {reviewFormSubmissionState.hasAttemptedSubmit &&
                  validationErrors.review}
              </p>
              {reviewFormValues.review.length === MAX_REVIEW_LENGTH && (
                <p className="text-sm text-yellow-600">
                  Maximum length reached!
                </p>
              )}
              <p className="text-xs text-gray-500">
                {reviewFormValues.review.length} / {MAX_REVIEW_LENGTH}
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={reviewFormSubmissionState.isSubmitting}
            className={`w-full rounded-md py-3 text-sm font-medium text-white transition-colors ${
              reviewFormSubmissionState.isSubmitting
                ? "bg-orange-400 cursor-not-allowed"
                : "bg-orange-600 hover:bg-orange-700"
            }`}
          >
            {reviewFormSubmissionState.isSubmitting
              ? "Submitting..."
              : "Submit Review"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ReviewForm;

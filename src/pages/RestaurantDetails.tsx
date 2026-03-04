import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRestaurantById, HttpError } from "../data/restaurantsService";
import type { Restaurant, Review } from "../models/SharedModels";
import { DetailsAbout } from "../components/DetailsAbout";
import { getAverageRating } from "../utils/rating";
import { DetailsHero } from "../components/DetailsHero";
import ReviewForm from "../components/ReviewForm/ReviewForm";
import { ReviewsList } from "../components/ReviewsList";

const RestaurantDetails = () => {
  const { id } = useParams<{ id: string }>();
  const restaurantId = id ?? "";

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);

  const handleReviewCreated = (createdReview: Review) => {
    setReviews((previousReviews) => [createdReview, ...previousReviews]);
  };

  useEffect(() => {
    if (!restaurantId.trim()) {
      setRestaurant(null);
      setIsLoading(false);
      setErrorMessage("Restaurant not found");
      return;
    }

    const loadRestaurant = async (): Promise<void> => {
      try {
        setIsLoading(true);
        setErrorMessage(null);

        const restaurantFromApi = await getRestaurantById(restaurantId);

        if (!restaurantFromApi) {
          setRestaurant(null);
          setErrorMessage("Restaurant not found");
          return;
        }

        setRestaurant(restaurantFromApi);
        setReviews(restaurantFromApi.reviews ?? []);
      } catch (error) {
        if (error instanceof HttpError) {
          if (error.status === 0) {
            setErrorMessage(
              "The server cannot be reached.Please try again later."
            );
            return;
          }

          if (error.status === 500) {
            setErrorMessage(
              "The server is currently unavailable.Please try again later."
            );
          }

          setErrorMessage(error.message);
          return;
        }

        setErrorMessage(
          "An unexpected error occurred. Please try again later."
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadRestaurant();
  }, [restaurantId]);

  if (isLoading)
    return (
      <div role="status" aria-live="polite">
        Loading restaurant...
      </div>
    );
  if (errorMessage) return <div role="alert">{errorMessage}</div>;
  if (!restaurant) return <div>Restaurant not found</div>;

  const { name, imageUrl, cuisine } = restaurant;

  const averageRating = getAverageRating(reviews);
  const reviewCount = reviews.length;

  return (
    <>
      <DetailsHero
        imageUrl={imageUrl}
        name={name}
        cuisine={cuisine}
        averageRating={averageRating}
        reviewCount={reviewCount}
      />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8">
          <div className="space-y-10">
            <DetailsAbout restaurant={restaurant} />
            <div className="lg:hidden mx-auto w-full max-w-md">
              <ReviewForm
                restaurantId={restaurant.id}
                onReviewCreated={handleReviewCreated}
              />
            </div>

            <ReviewsList reviews={reviews} />
          </div>

          <div className="hidden lg:block lg:col-span-1 lg:sticky lg:top-10 justify-self-center w-full max-w-md">
            <ReviewForm
              restaurantId={restaurant.id}
              onReviewCreated={handleReviewCreated}
            />
          </div>
        </div>
      </main>
    </>
  );
};

export default RestaurantDetails;

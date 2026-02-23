import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRestaurantById, HttpError } from "../data/restaurantsService";
import type { Restaurant } from "../models/SharedModels";
import { ReviewCard } from "../components/ReviewCard";
import { DetailsAbout } from "../components/DetailsAbout";
import { getAverageRating } from "../utils/rating";
import { DetailsHero } from "../components/DetailsHero";
import { ReviewForm } from "../components/ReviewForm";

const RestaurantDetails = () => {
  const { id } = useParams<{ id: string }>();
  const restaurantId = id ?? "";

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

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

  if (isLoading) return <div>Loading restaurant...</div>;
  if (errorMessage) return <div>{errorMessage}</div>;
  if (!restaurant) return <div>Restaurant not found</div>;

  const sortedReviews = [...restaurant.reviews].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const { name, imageUrl, cuisine, reviews } = restaurant;

  const averageRating = getAverageRating(reviews);
  const reviewCount = reviews.length;

  return (
    <div>
      <DetailsHero
        imageUrl={imageUrl}
        name={name}
        cuisine={cuisine}
        averageRating={averageRating}
        reviewCount={reviewCount}
      />
      <DetailsAbout restaurant={restaurant} />
      <div>
        {sortedReviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
      <ReviewForm />
    </div>
  );
};

export default RestaurantDetails;

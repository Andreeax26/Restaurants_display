import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRestaurantById, HttpError } from "../data/restaurantsService";
import type { Restaurant } from "../models/SharedModels";
import { DetailsAbout } from "../components/DetailsAbout";
import { getAverageRating } from "../utils/rating";
import { DetailsHero } from "../components/DetailsHero";
import { ReviewsList } from "../components/ReviewsList";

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

  const { name, imageUrl, cuisine, reviews } = restaurant;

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

      <main className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          <section className="lg:col-span-2 order-1">
            <DetailsAbout restaurant={restaurant} />
          </section>

          <section className="lg:col-span-1 order-2 lg:sticky lg:top-10 self-start">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <p className="text-xl font-semibold">Write a Review</p>
            </div>
          </section>

          <section className="lg:col-span-2 order-3">
            <ReviewsList reviews={reviews} />
          </section>
        </div>
      </main>
    </>
  );
};

export default RestaurantDetails;

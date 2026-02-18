import "tailwindcss";
import { useEffect, useState } from "react";
import { getRestaurants, HttpError } from "../data/restaurantsService";
import { RestaurantCard } from "../components/RestaurantCard";
import type { Restaurant } from "../models/SharedModels";

const RestaurantsListings = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const loadRestaurants = async (): Promise<void> => {
      try {
        setIsLoading(true);
        setErrorMessage(null);

        const restaurantsFromApi = await getRestaurants();
        setRestaurants(restaurantsFromApi);
      } catch (error) {
        if (error instanceof HttpError) {
          if (error.status === 0) {
            setErrorMessage("The server cannot be reached.");
            return;
          }

          if (error.status === 500) {
            setErrorMessage("A server error occurred. Please try again.");
            return;
          }

          setErrorMessage(error.message);
          return;
        }

        setErrorMessage("An unexpected error occurred.");
      } finally {
        setIsLoading(false);
      }
    };

    loadRestaurants();
  }, []);

  if (isLoading) {
    return <div className="text-center">Loading restaurants...</div>;
  }

  if (errorMessage) {
    return <div className="text-center text-red-600">{errorMessage}</div>;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-semibold text-slate-900 text-center">
        Discover Amazing Restaurants
      </h1>

      <p className="mt-2 text-slate-600 text-center">
        Read honest and share your dining experience with our community
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default RestaurantsListings;

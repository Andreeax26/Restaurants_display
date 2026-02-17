import "tailwindcss";
import { useEffect, useState } from "react";
import { getRestaurants } from "../data/restaurantsService";
import { RestaurantCard } from "../components/RestaurantCard";
import type { Restaurant } from "../models/SharedModels";

const RestaurantsListings = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    const loadRestaurants = async (): Promise<void> => {
      try {
        setIsLoading(true);
        setErrorMessage(null);

        const restaurantsFromApi = await getRestaurants();

        if (!isCancelled) {
          setRestaurants(restaurantsFromApi);
        }
      } catch (error) {
        if (!isCancelled) {
          if (error instanceof Error && error.message === "Failed to fetch") {
            setErrorMessage("Serverul nu poate fi accesat.");
            return;
          }

          if (error instanceof Error) {
            setErrorMessage(error.message);
            return;
          }
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    loadRestaurants();

    return () => {
      isCancelled = true;
    };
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

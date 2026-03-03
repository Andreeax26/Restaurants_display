import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { getRestaurants, HttpError } from "../data/restaurantsService";
import type { Restaurant } from "../models/SharedModels";
import Navbar from "./Navbar";

export type RestaurantsLayoutContext = {
  restaurants: Restaurant[];
};

const Layout = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const loadRestaurants = async () => {
      try {
        setIsLoading(true);
        setErrorMessage(null);

        const data = await getRestaurants();
        setRestaurants(data);
      } catch (error) {
        if (error instanceof HttpError) {
          if (error.status === 0)
            return setErrorMessage("The server cannot be reached.");
          if (error.status === 500)
            return setErrorMessage(
              "A server error occurred. Please try again."
            );
          return setErrorMessage(error.message);
        }
        setErrorMessage("An unexpected error occurred.");
      } finally {
        setIsLoading(false);
      }
    };

    loadRestaurants();
  }, []);

  const searchDisabled = isLoading || !!errorMessage;

  return (
    <div className="min-h-screen bg-background">
      <Navbar restaurants={restaurants} searchDisabled={searchDisabled} />

      <main className="mx-auto px-4 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="py-10 text-center">Loading restaurants...</div>
        ) : errorMessage ? (
          <div className="mx-auto mt-6 max-w-3xl rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errorMessage}
          </div>
        ) : (
          <Outlet context={{ restaurants }} />
        )}
      </main>
    </div>
  );
};

export default Layout;

import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { getRestaurants, HttpError } from "../data/restaurantsService";
import type { Restaurant } from "../models/SharedModels";
import "tailwindcss";
import Navbar from "./Navbar";

export type RestaurantsLayoutContext = {
  restaurants: Restaurant[];
  isLoading: boolean;
  errorMessage: string | null;
};

const Layout = () => {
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
  return (
    <div className="min-h-screen bg-background">
      <Navbar
        restaurants={restaurants}
        isLoading={isLoading}
        errorMessage={errorMessage}
      />
      <main className="mx-auto px-4 sm:px-6 lg:px-8">
        <Outlet context={{ restaurants, isLoading, errorMessage }} />
      </main>
    </div>
  );
};

export default Layout;

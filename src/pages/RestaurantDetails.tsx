import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRestaurantById, HttpError } from "../data/restaurantsService";
import type { Restaurant } from "../models/SharedModels";
import { DetailsAbout } from "../components/DetailsAbout";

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

        setErrorMessage("A apărut o eroare neașteptată.");
      } finally {
        setIsLoading(false);
      }
    };

    loadRestaurant();
  }, [restaurantId]);

  if (isLoading) return <div>Loading restaurant...</div>;
  if (errorMessage) return <div>{errorMessage}</div>;
  if (!restaurant) return <div>Restaurant not found</div>;

  return (
    <div>
      <h1>{restaurant.name}</h1>
      <div>details</div>
      <DetailsAbout restaurant={restaurant} />
    </div>
  );
};

export default RestaurantDetails;

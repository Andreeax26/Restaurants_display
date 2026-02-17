import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRestaurantById } from "../data/restaurantsService";
import type { Restaurant } from "../models/SharedModels";

const RestaurantDetails = () => {
  const { id } = useParams<{ id: string }>();
  const restaurantId = Number(id);

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!id || Number.isNaN(restaurantId)) {
      setRestaurant(null);
      setIsLoading(false);
      setErrorMessage("Restaurant not found");
      return;
    }

    let isCancelled = false;

    const loadRestaurant = async (): Promise<void> => {
      try {
        setIsLoading(true);
        setErrorMessage(null);

        const restaurantFromApi = await getRestaurantById(restaurantId);

        if (!isCancelled) {
          setRestaurant(restaurantFromApi);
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

    loadRestaurant();

    return () => {
      isCancelled = true;
    };
  }, [id, restaurantId]);

  if (isLoading) {
    return <div>Loading restaurant...</div>;
  }

  if (errorMessage) {
    return <div>{errorMessage}</div>;
  }

  if (!restaurant) {
    return <div>Restaurant not found</div>;
  }

  return (
    <div>
      <h1>{restaurant.name}</h1>
      <div>details</div>
    </div>
  );
};

export default RestaurantDetails;

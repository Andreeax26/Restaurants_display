import { useParams } from "react-router-dom";
import { getRestaurantById } from "../data/restaurantsService";

const RestaurantDetails = () => {
  const { id } = useParams<{ id: string }>();

  const restaurantId = Number(id);

  if (!id || Number.isNaN(restaurantId)) {
    return <div>Restaurant not found</div>;
  }

  const restaurant = getRestaurantById(restaurantId);

  if (!restaurant) {
    return <div>Restaurant not found</div>;
  }

  return <div>details</div>;
};

export default RestaurantDetails;

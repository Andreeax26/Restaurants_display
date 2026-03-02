import "tailwindcss";
import { useOutletContext } from "react-router-dom";
import type { RestaurantsLayoutContext } from "../components/Layout";
import { RestaurantCard } from "../components/RestaurantCard";

const RestaurantsListings = () => {
  const { restaurants, isLoading, errorMessage } =
    useOutletContext<RestaurantsLayoutContext>();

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

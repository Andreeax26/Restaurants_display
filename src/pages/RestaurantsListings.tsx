import "tailwindcss";
import { getRestaurants } from "../data/restaurantsService";
import { RestaurantCard } from "../components/RestaurantCard";

const RestaurantsListings = () => {
  const restaurants = getRestaurants();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-semibold text-slate-900 text-center">
        Discover Amazing Restaurants
      </h1>
      <p className="mt-2 text-slate-600 text-center">
        Read honest and share your dinning experience with our community
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {restaurants.map((r) => (
          <RestaurantCard key={r.id} restaurant={r} />
        ))}
      </div>
    </div>
  );
};

export default RestaurantsListings;

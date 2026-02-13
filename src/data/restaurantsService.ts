import restaurantsData from "./restaurants.json";
import type { Restaurant, Review } from "../models/SharedModels";

const restaurants = restaurantsData as Restaurant[];

export const getRestaurants = (): Restaurant[] => {
  return restaurants;
};

export const getRestaurantById = (id: number): Restaurant | undefined => {
  return restaurants.find((restaurant) => restaurant.id === id);
};

export const getReviewsByRestaurantId = (restaurantId: number): Review[] => {
  const restaurant = getRestaurantById(restaurantId);
  return restaurant?.reviews ?? [];
};

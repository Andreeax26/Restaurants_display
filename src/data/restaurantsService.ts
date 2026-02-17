import type { Restaurant } from "../models/SharedModels";
import { API_ROUTES } from "../../backend/data/apiRoutes";

const fetchJson = async <T>(url: string, init?: RequestInit): Promise<T> => {
  const res = await fetch(url, init);

  if (res.status === 404) {
    return null as unknown as T;
  }

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.error) message = body.error;
    } catch {
      // ignore
    }
    throw new Error(message);
  }

  return (await res.json()) as T;
};

export const getRestaurants = async (): Promise<Restaurant[]> =>
  fetchJson<Restaurant[]>(API_ROUTES.restaurants());

export const getRestaurantById = async (
  id: number
): Promise<Restaurant | null> =>
  fetchJson<Restaurant | null>(API_ROUTES.restaurantById(id));

export const getReviewsByRestaurantId = async (restaurantId: number) => {
  const response = await fetch(API_ROUTES.restaurantReviews(restaurantId));

  if (!response.ok) {
    throw new Error("Failed to load reviews");
  }

  return response.json();
};

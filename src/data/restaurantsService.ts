import type { Restaurant, Review } from "../models/SharedModels";
import { API_ROUTES } from "../../backend/data/apiRoutes";

const fetchJson = async <ResponseData>(
  endpointUrl: string,
  requestInit?: RequestInit
): Promise<ResponseData | null> => {
  const response = await fetch(endpointUrl, requestInit);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    let errorMessage = `Request failed (${response.status})`;

    try {
      const responseBody: unknown = await response.json();

      if (
        typeof responseBody === "object" &&
        responseBody !== null &&
        "error" in responseBody &&
        typeof (responseBody as { error?: unknown }).error === "string"
      ) {
        errorMessage = (responseBody as { error: string }).error;
      }
    } catch {
      // ignore JSON parsing errors for the error body
    }

    throw new Error(errorMessage);
  }

  return (await response.json()) as ResponseData;
};

export const getRestaurants = async (): Promise<Restaurant[]> => {
  const restaurants = await fetchJson<Restaurant[]>(API_ROUTES.restaurants());
  return restaurants ?? [];
};

export const getRestaurantById = async (
  restaurantId: number
): Promise<Restaurant | null> => {
  const restaurant = await fetchJson<Restaurant>(
    API_ROUTES.restaurantById(restaurantId)
  );
  return restaurant;
};

export const getReviewsByRestaurantId = async (
  restaurantId: number
): Promise<Review[]> => {
  const reviews = await fetchJson<Review[]>(
    API_ROUTES.restaurantReviews(restaurantId)
  );
  return reviews ?? [];
};

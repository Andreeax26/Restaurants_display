import type { Restaurant, Review } from "../models/SharedModels";
import { API_ROUTES } from "../../backend/data/apiRoutes";

export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const fetchJson = async <ResponseData>(
  endpointUrl: string,
  requestInit?: RequestInit
): Promise<ResponseData | null> => {
  let response: Response;

  try {
    response = await fetch(endpointUrl, requestInit);
  } catch {
    // Network error (server down, CORS, offline, etc.)
    throw new HttpError(0, "Network error");
  }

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

    throw new HttpError(response.status, errorMessage);
  }

  return (await response.json()) as ResponseData;
};

export const getRestaurants = async (): Promise<Restaurant[]> => {
  const restaurants = await fetchJson<Restaurant[]>(API_ROUTES.restaurants());
  return restaurants ?? [];
};

export const getRestaurantById = async (
  restaurantId: string
): Promise<Restaurant | null> => {
  const restaurant = await fetchJson<Restaurant>(
    API_ROUTES.restaurantById(restaurantId)
  );
  return restaurant;
};

export const getReviewsByRestaurantId = async (
  restaurantId: string
): Promise<Review[]> => {
  const reviews = await fetchJson<Review[]>(
    API_ROUTES.restaurantReviews(restaurantId)
  );
  return reviews ?? [];
};

export const getCuisines = async (): Promise<string[]> => {
  const cuisines = await fetchJson<string[]>(API_ROUTES.cuisines());
  return cuisines ?? [];
};

export type CreateReviewPayload = {
  name: string;
  rating: number;
  review: string;
};

export const addReviewByRestaurantId = async (
  restaurantId: string,
  payload: CreateReviewPayload
): Promise<Review> => {
  const createdReview = await fetchJson<Review>(
    API_ROUTES.restaurantReviews(restaurantId),
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }
  );

  if (createdReview === null) {
    throw new HttpError(404, "Restaurant not found");
  }

  return createdReview;
};

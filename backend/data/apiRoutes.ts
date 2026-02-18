const API_BASE_URL = "http://localhost:8055";

export const API_ROUTES = {
  restaurants: () => `${API_BASE_URL}/restaurants`,

  restaurantById: (restaurantId: number) =>
    `${API_BASE_URL}/restaurant/${restaurantId}`,

  restaurantReviews: (restaurantId: number) =>
    `${API_BASE_URL}/restaurant/${restaurantId}/reviews`,
} as const;

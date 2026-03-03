const API_BASE_URL = "http://localhost:8055";

export const API_ROUTES = {
  restaurants: () => `${API_BASE_URL}/restaurants`,

  restaurantById: (restaurantId: string) =>
    `${API_BASE_URL}/restaurant/${restaurantId}`,

  restaurantReviews: (restaurantId: string) =>
    `${API_BASE_URL}/restaurant/${restaurantId}/reviews`,

  cuisines: () => `${API_BASE_URL}/cuisines`,
} as const;

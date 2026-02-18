export const Routes = {
  home: () => "/",
  restaurantDetails: (id: string) => `/restaurant_details/${id}`,
} as const;

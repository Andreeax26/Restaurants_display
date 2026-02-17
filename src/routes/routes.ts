export const Routes = {
  home: () => "/",
  restaurantDetails: (id: number | string) => `/restaurant_details/${id}`,
} as const;

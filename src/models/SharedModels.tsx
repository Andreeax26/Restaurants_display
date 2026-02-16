export type Restaurant = {
  id: number;
  name: string;
  imageUrl: string;
  cuisine: string;
  priceRange: "$" | "$$" | "$$$";
  description: string;
  reviews: Review[];
  hours: {
    monday?: string;
    tuesday?: string;
    wednesday?: string;
    thursday?: string;
    friday?: string;
    saturday?: string;
    sunday?: string;
  };
  location: {
    address: string;
    neighborhood: string;
  };
};

export type Review = {
  id: number;
  restaurantId: number;
  user: {
    id: number;
    name: string;
  };
  rating: number;
  comment: string;
  createdAt: string;
};

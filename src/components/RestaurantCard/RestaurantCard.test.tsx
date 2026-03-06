import { render, screen } from "@testing-library/react";
import { describe, expect, test, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { RestaurantCard } from "./RestaurantCard";
import { getAverageRating } from "../../utils/rating";
import { Routes } from "../../routes/routes";
import type { Restaurant, Review } from "../../models/SharedModels";

beforeEach(() => {
  vi.clearAllMocks();
});

vi.mock("../StarRating/StarRating", () => ({
  StarRating: ({ rating }: { rating: number }) => (
    <div data-testid="star-rating">rating:{rating}</div>
  ),
}));

vi.mock("../../utils/rating", () => ({
  getAverageRating: vi.fn(),
}));

const mockedGetAverageRating = vi.mocked(getAverageRating);

const baseRestaurant: Restaurant = {
  id: "r1",
  name: "Trattoria Roma",
  imageUrl: "/img/roma.jpg",
  cuisine: "Italian",
  priceRange: "$$",
  description: "Authentic Italian food in the city center",
  reviews: [],
  hours: {},
  location: {
    neighborhood: "Centru",
    address: "Str. Exemplu 10",
  },
};

function renderWithRouter(ui: React.ReactNode) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

describe("RestaurantCard - render (5)", () => {
  beforeEach(() => {
    mockedGetAverageRating.mockReturnValue(0);
  });

  test("renders restaurant name", () => {
    renderWithRouter(<RestaurantCard restaurant={baseRestaurant} />);
    expect(
      screen.getByRole("heading", { name: /trattoria roma/i })
    ).toBeInTheDocument();
  });

  test("renders image with alt=name", () => {
    renderWithRouter(<RestaurantCard restaurant={baseRestaurant} />);
    expect(
      screen.getByRole("img", { name: /trattoria roma/i })
    ).toBeInTheDocument();
  });

  test("renders cuisine badge", () => {
    renderWithRouter(<RestaurantCard restaurant={baseRestaurant} />);
    expect(screen.getAllByText(/italian/i)[0]).toBeInTheDocument();
  });

  test("renders price range", () => {
    renderWithRouter(<RestaurantCard restaurant={baseRestaurant} />);
    expect(screen.getByText("$$")).toBeInTheDocument();
  });

  test("renders location text neighborhood + address", () => {
    renderWithRouter(<RestaurantCard restaurant={baseRestaurant} />);
    expect(
      screen.getAllByText(/centru,\s*str\. exemplu 10/i)[0]
    ).toBeInTheDocument();
  });
});

describe("RestaurantCard - behavior/logic (5)", () => {
  test("calls getAverageRating with reviews", () => {
    mockedGetAverageRating.mockReturnValue(4.2);

    const reviews: Review[] = [
      {
        id: "rev1",
        restaurantId: "r1",
        user: { id: "u1", name: "Ana" },
        rating: 5,
        comment: "Great!",
        createdAt: "2024-01-01T00:00:00.000Z",
      },
      {
        id: "rev2",
        restaurantId: "r1",
        user: { id: "u2", name: "Ion" },
        rating: 4,
        comment: "Very good",
        createdAt: "2024-01-02T00:00:00.000Z",
      },
    ];

    renderWithRouter(
      <RestaurantCard restaurant={{ ...baseRestaurant, reviews }} />
    );

    expect(mockedGetAverageRating).toHaveBeenCalledTimes(1);
    expect(mockedGetAverageRating).toHaveBeenCalledWith(reviews);
  });

  test("passes average rating to StarRating", () => {
    mockedGetAverageRating.mockReturnValue(4.2);

    renderWithRouter(<RestaurantCard restaurant={baseRestaurant} />);
    expect(screen.getByTestId("star-rating")).toHaveTextContent("rating:4.2");
  });

  test("renders average rating with 1 decimal", () => {
    mockedGetAverageRating.mockReturnValue(4.234);

    renderWithRouter(<RestaurantCard restaurant={baseRestaurant} />);
    expect(screen.getByText("4.2")).toBeInTheDocument();
  });

  test("renders 'No reviews' when reviews length is 0", () => {
    mockedGetAverageRating.mockReturnValue(0);

    renderWithRouter(<RestaurantCard restaurant={baseRestaurant} />);
    expect(screen.getAllByText(/no reviews/i)[0]).toBeInTheDocument();
  });

  test("renders pluralization: 1 review vs N reviews", () => {
    mockedGetAverageRating.mockReturnValue(4.0);

    const oneReviewRestaurant: Restaurant = {
      ...baseRestaurant,
      reviews: [
        {
          id: "rev1",
          restaurantId: "r1",
          user: { id: "u1", name: "Ana" },
          rating: 4,
          comment: "Nice",
          createdAt: "2024-01-01T00:00:00.000Z",
        },
      ],
    };

    const twoReviewsRestaurant: Restaurant = {
      ...baseRestaurant,
      reviews: [
        {
          id: "rev1",
          restaurantId: "r1",
          user: { id: "u1", name: "Ana" },
          rating: 5,
          comment: "Great!",
          createdAt: "2024-01-01T00:00:00.000Z",
        },
        {
          id: "rev2",
          restaurantId: "r1",
          user: { id: "u2", name: "Ion" },
          rating: 4,
          comment: "Very good",
          createdAt: "2024-01-02T00:00:00.000Z",
        },
      ],
    };

    const { rerender } = render(
      <MemoryRouter>
        <RestaurantCard restaurant={oneReviewRestaurant} />
      </MemoryRouter>
    );

    expect(screen.getAllByText(/1 review/i)[0]).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <RestaurantCard restaurant={twoReviewsRestaurant} />
      </MemoryRouter>
    );

    expect(screen.getAllByText(/2 reviews/i)[0]).toBeInTheDocument();
  });

  test("link navigates to restaurant details route", () => {
    mockedGetAverageRating.mockReturnValue(3.3);

    renderWithRouter(<RestaurantCard restaurant={baseRestaurant} />);

    const link = screen.getByRole("link", { name: /trattoria roma/i });

    expect(link).toHaveAttribute("href", Routes.restaurantDetails("r1"));
  });
});

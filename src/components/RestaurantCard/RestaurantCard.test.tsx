import { render, screen } from "@testing-library/react";
import { describe, expect, test, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { RestaurantCard } from "./RestaurantCard";
import { getAverageRating } from "../../utils/rating";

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

const baseRestaurant = {
  id: "r1",
  name: "Trattoria Roma",
  imageUrl: "/img/roma.jpg",
  cuisine: "Italian",
  priceRange: "$$",
  reviews: [],
  location: { neighborhood: "Centru", address: "Str. Exemplu 10" },
};

function renderWithRouter(ui: React.ReactNode, initialEntries = ["/"]) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
  );
}

describe("RestaurantCard - render (5)", () => {
  beforeEach(() => {
    (getAverageRating as any).mockReturnValue(0);
  });

  test("renders restaurant name", () => {
    renderWithRouter(<RestaurantCard restaurant={baseRestaurant as any} />);
    expect(
      screen.getByRole("heading", { name: /trattoria roma/i })
    ).toBeInTheDocument();
  });

  test("renders image with alt=name", () => {
    renderWithRouter(<RestaurantCard restaurant={baseRestaurant as any} />);
    expect(
      screen.getByRole("img", { name: /trattoria roma/i })
    ).toBeInTheDocument();
  });

  test("renders cuisine badge", () => {
    renderWithRouter(<RestaurantCard restaurant={baseRestaurant as any} />);
    expect(screen.getByText(/italian/i)).toBeInTheDocument();
  });

  test("renders price range", () => {
    renderWithRouter(<RestaurantCard restaurant={baseRestaurant as any} />);
    expect(screen.getByText("$$")).toBeInTheDocument();
  });

  test("renders location text neighborhood + address", () => {
    renderWithRouter(<RestaurantCard restaurant={baseRestaurant as any} />);
    expect(screen.getByText(/centru, str\. exemplu 10/i)).toBeInTheDocument();
  });
});

describe("RestaurantCard - behavior/logic (5)", () => {
  test("calls getAverageRating with reviews", () => {
    (getAverageRating as any).mockReturnValue(4.2);
    const reviews = [{ rating: 5 }, { rating: 4 }];
    renderWithRouter(
      <RestaurantCard restaurant={{ ...baseRestaurant, reviews } as any} />
    );

    expect(getAverageRating).toHaveBeenCalledTimes(1);
    expect(getAverageRating).toHaveBeenCalledWith(reviews);
  });

  test("passes average rating to StarRating", () => {
    (getAverageRating as any).mockReturnValue(4.2);

    renderWithRouter(<RestaurantCard restaurant={baseRestaurant as any} />);
    expect(screen.getByTestId("star-rating")).toHaveTextContent("rating:4.2");
  });

  test("renders average rating with 1 decimal using toFixed(1)", () => {
    (getAverageRating as any).mockReturnValue(4.234);

    renderWithRouter(<RestaurantCard restaurant={baseRestaurant as any} />);
    expect(screen.getByText("4.2")).toBeInTheDocument();
  });

  test("renders 'No reviews' when reviews length is 0", () => {
    (getAverageRating as any).mockReturnValue(0);

    renderWithRouter(<RestaurantCard restaurant={baseRestaurant as any} />);
    expect(screen.getByText(/\(no reviews\)/i)).toBeInTheDocument();
  });

  test("renders pluralization: 1 review vs N reviews", () => {
    (getAverageRating as any).mockReturnValue(4.0);

    const { rerender } = render(
      <MemoryRouter>
        <RestaurantCard
          restaurant={{ ...baseRestaurant, reviews: [{ rating: 4 }] } as any}
        />
      </MemoryRouter>
    );

    expect(screen.getByText(/\(1 review\)/i)).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <RestaurantCard
          restaurant={
            {
              ...baseRestaurant,
              reviews: [{ rating: 5 }, { rating: 4 }],
            } as any
          }
        />
      </MemoryRouter>
    );

    expect(screen.getByText(/\(2 reviews\)/i)).toBeInTheDocument();
  });

  test("link navigates to restaurant details route", () => {
    (getAverageRating as any).mockReturnValue(3.3);

    renderWithRouter(<RestaurantCard restaurant={baseRestaurant as any} />);
    const link = screen.getByRole("link");

    expect(link).toHaveAttribute("href", expect.stringContaining("r1"));
  });
});

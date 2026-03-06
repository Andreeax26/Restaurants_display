import { render, screen, act, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi, beforeEach, afterEach } from "vitest";
import ReviewForm from "./ReviewForm";
import type { Review } from "../../models/SharedModels";

describe("ReviewForm - behavior/validation (5)", () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    globalThis.fetch = vi.fn();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  test("submit empty form shows all 3 validation errors", async () => {
    const user = userEvent.setup();
    render(<ReviewForm restaurantId="r1" onReviewCreated={() => {}} />);

    await user.click(screen.getByRole("button", { name: /submit review/i }));

    expect(screen.getByText("Name is required")).toBeInTheDocument();
    expect(screen.getByText("Please select a rating")).toBeInTheDocument();
    expect(screen.getByText("Please write a few words")).toBeInTheDocument();
  });

  test("selecting a rating removes rating error after submit attempt", async () => {
    const user = userEvent.setup();
    render(<ReviewForm restaurantId="r1" onReviewCreated={() => {}} />);

    await user.click(screen.getByRole("button", { name: /submit review/i }));
    expect(screen.getByText("Please select a rating")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "3 star" }));

    expect(
      screen.queryByText("Please select a rating")
    ).not.toBeInTheDocument();
  });

  test("shows live review count", async () => {
    const user = userEvent.setup();
    render(<ReviewForm restaurantId="r1" onReviewCreated={() => {}} />);

    await user.type(screen.getByLabelText(/your review/i), "abc");

    expect(screen.getByText(/3 \/ 500/)).toBeInTheDocument();
  });

  test("successful submit calls fetch, calls onReviewCreated, resets fields, shows success message then hides after 4s", async () => {
    const user = userEvent.setup();
    const onReviewCreated = vi.fn();

    const createdReview: Review = {
      id: "rev1",
      restaurantId: "r1",
      user: {
        id: "u1",
        name: "Ana",
      },
      rating: 5,
      comment: "Great!",
      createdAt: "2024-01-01T00:00:00.000Z",
    };

    const fetchMock = vi.mocked(globalThis.fetch);

    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => createdReview,
    } as Response);

    render(<ReviewForm restaurantId="r1" onReviewCreated={onReviewCreated} />);

    await user.type(screen.getByLabelText(/your name/i), " Ana ");
    await user.click(screen.getByRole("button", { name: "5 star" }));
    await user.type(screen.getByLabelText(/your review/i), " Great! ");

    vi.useFakeTimers();

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /submit review/i }));
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:8055/restaurant/r1/reviews",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Ana",
          rating: 5,
          review: "Great!",
        }),
      }
    );

    expect(onReviewCreated).toHaveBeenCalledTimes(1);
    expect(onReviewCreated).toHaveBeenCalledWith(createdReview);

    const status = screen.getByRole("status");
    expect(status.className).toContain("opacity-100");

    expect(screen.getByLabelText(/your name/i)).toHaveValue("");
    expect(screen.getByLabelText(/your review/i)).toHaveValue("");

    act(() => {
      vi.advanceTimersByTime(4000);
    });

    expect(status.className).toContain("opacity-0");
  });

  test("server error shows alert message from response body error", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.mocked(globalThis.fetch);

    fetchMock.mockResolvedValue({
      ok: false,
      json: async () => ({ error: "Rating service down" }),
    } as Response);

    render(<ReviewForm restaurantId="r1" onReviewCreated={() => {}} />);

    await user.type(screen.getByLabelText(/your name/i), "Ana");
    await user.click(screen.getByRole("button", { name: "4 star" }));
    await user.type(screen.getByLabelText(/your review/i), "Ok");
    await user.click(screen.getByRole("button", { name: /submit review/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Rating service down"
    );
  });
});

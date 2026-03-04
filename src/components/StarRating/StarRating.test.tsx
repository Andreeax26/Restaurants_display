import { render } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { StarRating } from "./StarRating";

function getStars(container: HTMLElement) {
  return Array.from(container.querySelectorAll("svg"));
}

function countFilled(stars: SVGElement[]) {
  return stars.filter((s) => s.className.baseVal.includes("fill-yellow-500"))
    .length;
}

describe("StarRating - render (5)", () => {
  test("renders 5 stars", () => {
    const { container } = render(<StarRating rating={3} />);
    expect(getStars(container)).toHaveLength(5);
  });

  test("rating 0 -> 0 filled", () => {
    const { container } = render(<StarRating rating={0} />);
    const stars = getStars(container) as unknown as SVGElement[];
    expect(countFilled(stars)).toBe(0);
  });

  test("rating 5 -> 5 filled", () => {
    const { container } = render(<StarRating rating={5} />);
    const stars = getStars(container) as unknown as SVGElement[];
    expect(countFilled(stars)).toBe(5);
  });

  test("rounds rating (4.2 -> 4 filled)", () => {
    const { container } = render(<StarRating rating={4.2} />);
    const stars = getStars(container) as unknown as SVGElement[];
    expect(countFilled(stars)).toBe(4);
  });

  test("rounds rating (4.5 -> 5 filled)", () => {
    const { container } = render(<StarRating rating={4.5} />);
    const stars = getStars(container) as unknown as SVGElement[];
    expect(countFilled(stars)).toBe(5);
  });
});

describe("StarRating - behavior/logic (5)", () => {
  test("rating 1 -> 1 filled", () => {
    const { container } = render(<StarRating rating={1} />);
    const stars = getStars(container) as unknown as SVGElement[];
    expect(countFilled(stars)).toBe(1);
  });

  test("rating 2.49 -> rounds to 2", () => {
    const { container } = render(<StarRating rating={2.49} />);
    const stars = getStars(container) as unknown as SVGElement[];
    expect(countFilled(stars)).toBe(2);
  });

  test("rating 2.5 -> rounds to 3", () => {
    const { container } = render(<StarRating rating={2.5} />);
    const stars = getStars(container) as unknown as SVGElement[];
    expect(countFilled(stars)).toBe(3);
  });

  test("filled stars have yellow fill class", () => {
    const { container } = render(<StarRating rating={3} />);
    const stars = getStars(container) as unknown as SVGElement[];
    const filled = stars.filter((s) =>
      s.className.baseVal.includes("fill-yellow-500")
    );
    expect(filled).toHaveLength(3);
  });

  test("unfilled stars have gray stroke class", () => {
    const { container } = render(<StarRating rating={3} />);
    const stars = getStars(container) as unknown as SVGElement[];
    const unfilled = stars.filter((s) =>
      s.className.baseVal.includes("stroke-gray-400")
    );
    expect(unfilled.length).toBeGreaterThan(0);
  });
});

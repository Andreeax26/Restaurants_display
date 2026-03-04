import { render } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { StarRating } from "./StarRating";

function getStars(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll("svg")
  ) as unknown as SVGElement[];
}

function countFilled(stars: SVGElement[]) {
  return stars.filter((s) => s.className.baseVal.includes("fill-yellow-500"))
    .length;
}

describe("StarRating", () => {
  test("renders exactly 5 stars", () => {
    const { container } = render(<StarRating rating={3} />);
    expect(getStars(container)).toHaveLength(5);
  });

  test("rating 0 -> 0 filled", () => {
    const { container } = render(<StarRating rating={0} />);
    expect(countFilled(getStars(container))).toBe(0);
  });

  test("rating 5 -> 5 filled", () => {
    const { container } = render(<StarRating rating={5} />);
    expect(countFilled(getStars(container))).toBe(5);
  });

  test("rounding: 2.49 -> 2 filled, 2.5 -> 3 filled", () => {
    const a = render(<StarRating rating={2.49} />);
    expect(countFilled(getStars(a.container))).toBe(2);

    const b = render(<StarRating rating={2.5} />);
    expect(countFilled(getStars(b.container))).toBe(3);
  });

  test("applies correct classes: filled is yellow, unfilled is gray", () => {
    const { container } = render(<StarRating rating={3} />);
    const stars = getStars(container);

    const filled = stars.filter((s) =>
      s.className.baseVal.includes("fill-yellow-500")
    );
    const unfilled = stars.filter((s) =>
      s.className.baseVal.includes("stroke-gray-400")
    );

    expect(filled).toHaveLength(3);
    expect(unfilled).toHaveLength(2);
  });
});

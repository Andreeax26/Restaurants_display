// src/utils/format.ts   (sau src/utils/formatHours.ts)

import type { Restaurant } from "../models/SharedModels";

export const formatHours = (hours: Restaurant["hours"]): string => {
  if (!hours || Object.values(hours).every((t) => !t)) {
    return "Hours not available";
  }

  const days = [
    { full: "monday", short: "Mon" },
    { full: "tuesday", short: "Tue" },
    { full: "wednesday", short: "Wed" },
    { full: "thursday", short: "Thu" },
    { full: "friday", short: "Fri" },
    { full: "saturday", short: "Sat" },
    { full: "sunday", short: "Sun" },
  ];

  const parts: string[] = [];
  let currentDays: string[] = [];
  let currentTime = "";

  days.forEach(({ full, short }) => {
    const time = hours[full as keyof typeof hours] || "Closed";

    if (time === currentTime && currentDays.length > 0) {
      currentDays.push(short);
    } else {
      if (currentDays.length > 0) {
        const dayStr =
          currentDays.length === 1
            ? currentDays[0]
            : `${currentDays[0]}-${currentDays[currentDays.length - 1]}`;

        parts.push(`${dayStr}: ${currentTime}`);
      }

      currentDays = [short];
      currentTime = time;
    }
  });

  if (currentDays.length > 0) {
    const dayStr =
      currentDays.length === 1
        ? currentDays[0]
        : `${currentDays[0]}-${currentDays[currentDays.length - 1]}`;

    parts.push(`${dayStr}: ${currentTime}`);
  }

  return parts.join(".");
};

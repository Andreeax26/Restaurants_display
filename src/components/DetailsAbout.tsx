import { MapPin, Clock, DollarSign } from "lucide-react";
import { useState } from "react";
import type { Restaurant } from "../models/SharedModels";
import { formatHours } from "../utils/formatHours";

export const DetailsAbout = ({ restaurant }: { restaurant: Restaurant }) => {
  const { description, location, hours, priceRange } = restaurant;
  const [expanded, setExpanded] = useState(false);
  const maxPreviewLength = 180;

  const isLong = description && description.length > maxPreviewLength;
  const previewText =
    isLong && !expanded
      ? description.slice(0, maxPreviewLength).trim() + "..."
      : description;

  return (
    <div className="bg-[#fbf7f3] rounded-xl shadow-md overflow-hidden border border-gray-200">
      <div className="p-6 space-y-6">
        <div className="text-xl md:text-2xl font-bold text-gray-800">About</div>

        <div>
          <p className="text-gray-700">
            {previewText || "No description available."}

            {isLong && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="ml-1 text-orange-500 font-medium hover:text-orange-600"
              >
                {expanded ? " see less" : " see more"}
              </button>
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-start">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-orange-600" />
            <div>
              <div className="text-sm font-semibold text-gray-500">
                Location
              </div>
              <p className="text-gray-800 font-medium">
                {location?.neighborhood}, {location?.address}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 text-orange-600" />
            <div>
              <div className="text-sm font-semibold text-gray-500">Hours</div>
              <div className="text-gray-800 font-medium">
                {formatHours(hours)
                  .split(".")
                  .map((group, index) => (
                    <div key={index}>{group}</div>
                  ))}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <DollarSign className="h-5 w-5 text-orange-600" />
            <div>
              <div className="text-sm font-semibold text-gray-500">
                Price Range
              </div>
              <p className="text-gray-800 font-medium">{priceRange}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

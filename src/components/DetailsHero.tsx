import "tailwindcss";
import { Link } from "react-router-dom";
import { StarRating } from "./StarRating/StarRating";
import { Routes } from "../routes/routes";
import { LuArrowLeft } from "react-icons/lu";

type RestaurantProps = {
  imageUrl: string;
  name: string;
  cuisine: string;
  averageRating: number;
  reviewCount: number;
};

export const DetailsHero = ({
  imageUrl,
  name,
  cuisine,
  averageRating,
  reviewCount,
}: RestaurantProps) => {
  return (
    <div className="-mx-4 sm:-mx-6 lg:-mx-8">
      <header className="relative h-80 w-full overflow-hidden">
        <img src={imageUrl} alt={name} className="h-full w-full object-cover" />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/70" />

        {/* Content */}
        <div className="absolute inset-x-0 bottom-4 text-white">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              to={Routes.home()}
              aria-label="Back to restaurants"
              className="mb-3 inline-flex items-center gap-2 rounded-md bg-background px-4 py-2 text-sm font-medium text-gray-900 shadow-sm hover:bg-gray-100"
            >
              <LuArrowLeft />
              <span>Back to restaurants</span>
            </Link>

            <div className="text-3xl font-bold">{name}</div>

            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
              <span className="rounded-2xl px-4 py-2 bg-[rgba(233,224,224,0.18)] shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[5.9px] border border-[rgba(233,224,224,0.5)]">
                {cuisine}
              </span>

              <div className="flex items-center gap-2">
                <StarRating rating={averageRating} />
                <span className="text-sm font-medium text-white">
                  {averageRating.toFixed(1)}
                </span>
                <span className="text-white/80">({reviewCount} reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

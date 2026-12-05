
import DestinationCard from "./DestinationCard";
import type { HomeDestination } from "./DestinationsSection";

interface DestinationGridProps {
  destinations: HomeDestination[];
}

export default function DestinationGrid({
  destinations,
}: DestinationGridProps) {
  if (destinations.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
      {destinations.map((destination, index) => {
        const featured = index === 0;

        const layout =
          index === 0
            ? "md:col-span-2 lg:col-span-7"
            : index === 1
              ? "md:col-span-1 lg:col-span-5"
              : index === 2
                ? "md:col-span-1 lg:col-span-5"
                : "md:col-span-1 lg:col-span-7";

        return (
          <div
            key={destination._id}
            className={layout}
          >
            <DestinationCard
              destination={destination}
              featured={featured}
              priority={index === 0}
            />
          </div>
        );
      })}
    </div>
  );
}

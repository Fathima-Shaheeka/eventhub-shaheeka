
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

interface FavouriteButtonProps {
  eventId: string;
}

export default function FavouriteButton({
  eventId,
}: FavouriteButtonProps) {
  const [isFavourite, setIsFavourite] = useState(false);

  // Check saved favourites
  useEffect(() => {
    try {
      const savedData = localStorage.getItem("favourites");
      const savedFavourites: string[] = savedData
        ? JSON.parse(savedData)
        : [];

      setIsFavourite(savedFavourites.includes(eventId));
    } catch (error) {
      console.error("Error loading favourites:", error);
      setIsFavourite(false);
    }
  }, [eventId]);

  // Add or remove favourite
  const handleFavourite = () => {
    try {
      const savedData = localStorage.getItem("favourites");
      const savedFavourites: string[] = savedData
        ? JSON.parse(savedData)
        : [];

      let updatedFavourites: string[];

      if (savedFavourites.includes(eventId)) {
        updatedFavourites = savedFavourites.filter(
          (id) => id !== eventId
        );
      } else {
        updatedFavourites = [...savedFavourites, eventId];
      }

      localStorage.setItem(
        "favourites",
        JSON.stringify(updatedFavourites)
      );

      setIsFavourite(updatedFavourites.includes(eventId));
    } catch (error) {
      console.error("Error updating favourites:", error);
    }
  };

  return (
    <button
      type="button"
      onClick={handleFavourite}
      aria-label={
        isFavourite
          ? "Remove from favourites"
          : "Add to favourites"
      }
      aria-pressed={isFavourite}
      className="p-2 rounded-full hover:bg-red-50 transition-colors"
    >
      <Heart
        size={24}
        strokeWidth={2}
        className={
          isFavourite
            ? "fill-red-500 text-red-500"
            : "text-slate-400"
        }
      />
    </button>
  );
}


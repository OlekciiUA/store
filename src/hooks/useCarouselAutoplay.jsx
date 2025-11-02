import { useEffect, useRef } from "react";
import { startAutoPlay, rightElement, stopAutoPlay } from "../mainFunctions/changePhoto";

export const useCarouselAutoplay = ({ items, width, isAnimating, setIsAnimating, setOffset }) => {
  const autoPlayRef = useRef(null);

  useEffect(() => {
    if (!items.length || !width) return;

    startAutoPlay({
      autoPlayRef,
      rightElement: () => rightElement({ isAnimating, width, setIsAnimating, setOffset }),
    });

    return () => stopAutoPlay(autoPlayRef);
  }, [items, width, isAnimating, setIsAnimating, setOffset]);

  return { autoPlayRef };
};

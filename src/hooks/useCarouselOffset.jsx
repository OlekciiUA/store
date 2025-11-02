import { useEffect } from "react";

const duration = 300;

export function useCarouselOffset({ infinite, items, width, numberOfCards, offset, setOffset, setTransitionDuration }) {
  useEffect(() => {
    if (!infinite || !items.length || !width) return;

    let timer;

    if (offset === 0) {
      setTransitionDuration(0);
      setOffset(-width * numberOfCards);
    } else if (offset <= -(width * (items.length - numberOfCards))) {
      timer = setTimeout(() => {
        setTransitionDuration(0);
        setOffset(-width * numberOfCards);
      }, duration);
    } else if (offset >= -(width * (numberOfCards - 1))) {
      timer = setTimeout(() => {
        setTransitionDuration(0);
        setOffset(-(width * (items.length - numberOfCards * 2)));
      }, duration);
    }

    return () => clearTimeout(timer);
  }, [offset, infinite, items, width, numberOfCards, setOffset, setTransitionDuration]);
}

import { useEffect } from "react";

export const useInfiniteScroll = (callback, isLoading, itemsLength, total, endReached) => {

  useEffect(() => {
    const onScroll = () => {

      if (isLoading || endReached) return;
      if (itemsLength >= total) return;
      console.log(2);
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
        callback();
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [callback, endReached, isLoading, itemsLength, total]);
};

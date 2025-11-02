import { useCallback, useRef } from "react";

export const useCarouselSwipe = (handleChange) => {
    const swipeRef = useRef({ startX: 0, endX: 0 });

    const onTouchStart = useCallback((e) => {
        swipeRef.current.startX = e.touches[0].clientX;
    }, []);

    const onTouchMove = useCallback((e) => {
        swipeRef.current.endX = e.touches[0].clientX;
    }, []);

    const onTouchEnd = useCallback(() => {
        const deltaX = swipeRef.current.endX - swipeRef.current.startX;
        if (Math.abs(deltaX) > 30) {
            if (deltaX > 0) handleChange("left");
            else handleChange("right");
        }
    }, [handleChange]);

    return { onTouchStart, onTouchMove, onTouchEnd };
};
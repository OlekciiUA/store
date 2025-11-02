
import { useMemo } from "react";
import "./CarouselIndicators.scss";

export const CarouselIndicators = ({ children, offset, width, infinite, onDotClick, numberOfCards }) => {
  const currentIndex = useMemo(() => {
    if (!width || !children || !children.length) return 0;

    let baseIndex = Math.round(Math.abs(offset) / width);

    if (infinite) {
      baseIndex = (baseIndex - numberOfCards + children.length) % children.length;
    }

    return baseIndex;
  }, [width, children, offset, infinite, numberOfCards]);

  return (
    <div className="carousel__Indicators">
      {children.map((_, index) => (
        <div
          key={index}
          className={`carousel__Indicator ${currentIndex === index ? "active" : ""}`}
          onClick={() => onDotClick(index)}
        />
      ))}
    </div>
  );
};

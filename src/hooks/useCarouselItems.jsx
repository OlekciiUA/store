import { useEffect } from "react";

export const useCarouselItems = ({ children, infinite, width, setItems, setOffset, numberOfCards }) => {
  useEffect(() => {
    if (!children || !width) return;
   
    let prepared = children;

    if (infinite && Array.isArray(children)) {
      const prefix = children.slice(-numberOfCards);
      const postfix = children.slice(0, numberOfCards);
      prepared = [...prefix, ...children, ...postfix];
      setOffset(-width * numberOfCards);
    } else {
      setOffset(0);
    }

    setItems(prepared.map((child, i) => (
      <div
        key={i}
        className="carousel__Item"
        style={{ minWidth: width }}
      >
        {child}
      </div>
    )));
  }, [children, infinite, width, setItems, setOffset, numberOfCards]);
};

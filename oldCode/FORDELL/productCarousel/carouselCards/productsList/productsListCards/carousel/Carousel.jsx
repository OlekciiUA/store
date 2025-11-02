import { useState, useEffect, useCallback } from "react";
import "./Carousel.scss";
import NextPhoto from "../../../../../nextPhoto/NextPhoto";
import ItemsCarousel from "./itemsCarousel/ItemsCarousel";
import { CarouselContext } from "../../../../../../context/carouselContext";
import { useElementSize } from "../../../../../../../hooks/useElementSize";
import { rightElement, stopAutoPlay, startAutoPlay, handleDotClick, handleChange, } from "../../../../../../../mainFunctions/changePhoto";
import { useCarouselItems } from "../../../../../../../hooks/useCarouselItems";
import { useAnimationUnlock } from "../../../../../../../hooks/useAnimationUnlock";
import { useCarouselAutoplay } from "../../../../../../../hooks/useCarouselAutoplay";
import { useCarouselSwipe } from "../../../../../../../hooks/useCarouselSwipe";
import { CarouselIndicators } from "./carouselIndicators/CarouselIndicators";
import { useCarouselOffset } from "../../../../../../../hooks/useCarouselOffset";

const duration = 300;

const Carousel = ({ children, infinite, numberOfCards, }) => {
  const [offset, setOffset] = useState(0);
  const [items, setItems] = useState([]);
  const [transitionDuration, setTransitionDuration] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const [setRef, size] = useElementSize();
  const width = Math.round(size.width / numberOfCards);

  const { startUnlock, stopUnlock, resetUnlock } = useAnimationUnlock(setIsAnimating, duration);
  const childrenLength = children.length;

  useCarouselItems({ children, infinite, width, setItems, setOffset, numberOfCards });
  const { autoPlayRef } = useCarouselAutoplay({ items, width, isAnimating, setIsAnimating, setOffset });

  useCarouselOffset({ infinite, items, width, numberOfCards, offset, setOffset, setTransitionDuration });

  useEffect(() => {
    if (transitionDuration === 0) {
      const raf = requestAnimationFrame(() => setTransitionDuration(duration));
      return () => cancelAnimationFrame(raf);
    }
  }, [transitionDuration]);

  useEffect(() => {
    if (isAnimating) startUnlock();
    return stopUnlock;
  }, [isAnimating, startUnlock, stopUnlock]);

  const { onTouchStart, onTouchMove, onTouchEnd } = useCarouselSwipe((dir) =>
    handleChange({ direction: dir, isAnimating, width, setIsAnimating, setOffset, resetUnlock })
  );

  const handleLeft = useCallback(
    () => handleChange({ direction: "left", isAnimating, width, setIsAnimating, setOffset, resetUnlock }),
    [isAnimating, width, resetUnlock]
  );

  const handleRight = useCallback(
    () => handleChange({ direction: "right", isAnimating, width, setIsAnimating, setOffset, resetUnlock }),
    [isAnimating, width, resetUnlock]
  );


  console.log(infinite);//???????
  

  return (
    <CarouselContext.Provider value={width}>
      <div
        className="carousel__Main__Container fade-in"
        ref={setRef}
        onMouseEnter={() => stopAutoPlay(autoPlayRef)}
        onMouseLeave={() =>
          startAutoPlay({
            autoPlayRef,
            rightElement: () => rightElement({ isAnimating, width, setIsAnimating, setOffset }),
          })
        }
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <NextPhoto
          imgArrow="arrowLeft"
          radius="0 4px 4px 0"
          width="3%"
          height="80%"
          position="static"
          changePhoto={handleLeft}
        />

        <div className="carousel__Container">
          <div
            className="all__Carousel__Items"
            style={{
              transitionDuration: `${transitionDuration}ms`,
              transform: `translateX(${offset}px)`,
            }}
          >
            {items}
          </div>
        </div>

        <NextPhoto
          imgArrow="arrowRight"
          radius="4px 0 0 4px"
          width="3%"
          height="80%"
          position="static"
          changePhoto={handleRight}
        />
      </div>


      <CarouselIndicators
        children={children}
        offset={offset}
        width={width}
        infinite={infinite}
        onDotClick={(index) =>
          handleDotClick({
            index,
            width,
            infinite,
            childrenLength,
            setOffset,
            autoPlayRef,
            resetUnlock,
            isAnimating,
            setIsAnimating,
            numberOfCards,
          })
        }
        numberOfCards={numberOfCards}
      />
    </CarouselContext.Provider>
  );
};

export default Carousel;
Carousel.ItemsCarousel = ItemsCarousel;
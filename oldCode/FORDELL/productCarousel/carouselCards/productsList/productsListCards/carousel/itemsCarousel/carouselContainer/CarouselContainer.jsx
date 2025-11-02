import { useState, useEffect, useRef, forwardRef } from "react";
import NextPhoto from "../../../../../../../nextPhoto/NextPhoto";
import { rightElement, startAutoPlay, stopAutoPlay } from "../../../../../../../../../mainFunctions/changePhoto";

// // const duration = 300; 

// // const CarouselContainer = ({
// //   setRef,
// //   autoPlayRef,
// //   onTouchStart,
// //   onTouchMove,
// //   onTouchEnd,
// //   handleLeft,
// //   handleRight,
// //   items,
// //   offset,
// //   setOffset,
// //   isAnimating,
// //   setIsAnimating,
// //   infinite,
// //   numberOfCards,
// //   width,
// // }) => {
// //   const [transitionDuration, setTransitionDuration] = useState(0);
// //   const initializedRef = useRef(false);

// //   // DEBUG: общий лог статуса — полезно, чтобы увидеть почему init не сработал
// //   // useEffect(() => {
// //   //   console.log("CarouselContainer status:", {
// //   //     infinite,
// //   //     itemsLength: items?.length,
// //   //     width,
// //   //     offset,
// //   //     initialized: initializedRef.current,
// //   //     numberOfCards,
// //   //   });
// //   // }, [infinite, items, width, offset, numberOfCards]);

// //   // Однократная инициализация offset (без анимации) — срабатывает как только есть items и width
// //   useEffect(() => {
// //     // Если не бесконечная, либо ещё нет айтемов/ширины — ждём
// //     if (!infinite) return;
// //     if (!items || items.length === 0) return;
// //     if (!width || width === 0) return;
// //     if (initializedRef.current) return; // уже инициализировали

// //     const expected = -width * numberOfCards;
// //     // логируем текущую ситуацию
// //     console.log("Trying initial offset set:", { offset, expected });

// //     // если offset уже установлен корректно — пометим как инициализированное, но не трогаем
// //     if (offset === expected) {
// //       console.log("Offset already initialized:", offset);
// //       initializedRef.current = true;
// //       return;
// //     }

// //     // инициализируем: без анимации ставим стартовую позицию
// //     console.log("First render -> set initial offset without animation to", expected);
// //     setTransitionDuration(0);
// //     setOffset(expected);
// //     initializedRef.current = true;
// //   }, [infinite, items, width, numberOfCards, offset, setOffset]);

// //   // Управление смещением при попадании на клоны (правый/левый)
// //   useEffect(() => {
// //     if (!infinite || !items || items.length === 0 || !width) return;

// //     // правая зона клонов: если ушли слишком вправо — прыгаем на реальную область
// //     const rightThreshold = -(width * (items.length - numberOfCards));
// //     if (offset <= rightThreshold) {
// //       const newOffset = -width * numberOfCards;
// //       console.log("Reached right clone -> resetting offset to:", newOffset);
// //       const timer = setTimeout(() => {
// //         setTransitionDuration(0);
// //         setOffset(newOffset);
// //         // включить анимацию снова через RAF (опционально)
// //         requestAnimationFrame(() => setTransitionDuration(duration));
// //       }, duration);
// //       return () => clearTimeout(timer);
// //     }

// //     // левая зона клонов
// //     const leftThreshold = -(width * (numberOfCards - 1));
// //     if (offset >= leftThreshold) {
// //       const newOffset = -(width * (items.length - numberOfCards * 2));
// //       console.log("Reached left clone -> resetting offset to:", newOffset);
// //       const timer = setTimeout(() => {
// //         setTransitionDuration(0);
// //         setOffset(newOffset);
// //         requestAnimationFrame(() => setTransitionDuration(duration));
// //       }, duration);
// //       return () => clearTimeout(timer);
// //     }
// //   }, [offset, infinite, items, width, numberOfCards, setOffset]);



// //   // Включаем анимацию (если нужна) через RAF — этот эффект безопасно можно оставлять
// //   useEffect(() => {
// //     if (transitionDuration !== 0) return;
// //     const raf = requestAnimationFrame(() => {
// //       console.log("Enabling transitionDuration:", duration);
// //       setTransitionDuration(300);
// //     });
// //     return () => cancelAnimationFrame(raf);
// //   }, [transitionDuration]);


  

// //   // Логи для отладки transitionDuration и offset
// //   useEffect(() => {
// //     console.log("Offset changed (container):", offset);
// //   }, [offset]);
// //   useEffect(() => {
// //     console.log("TransitionDuration changed (container):", transitionDuration);
// //   }, [transitionDuration]);

// //   return (
// //     <div
// //       className="carousel__Main__Container"
// //       ref={setRef}
// //       onMouseEnter={() => stopAutoPlay(autoPlayRef)}
// //       onMouseLeave={() =>
// //         startAutoPlay({
// //           autoPlayRef,
// //           rightElement: () => rightElement({ isAnimating, width, setIsAnimating, setOffset }),
// //         })
// //       }
// //       onTouchStart={onTouchStart}
// //       onTouchMove={onTouchMove}
// //       onTouchEnd={onTouchEnd}
// //     >
// //       <NextPhoto imgArrow="arrowLeft" radius="0 4px 4px 0" width="3%" height="80%" position="static" changePhoto={handleLeft} />

// //       <div className="carousel__Container">
// //         <div
// //           className="all__Carousel__Items"
// //           style={{
// //             transitionDuration: `${transitionDuration}ms`,
// //             transform: `translateX(${offset}px)`,
// //           }}
// //         >
// //           {items}
// //         </div>
// //       </div>

// //       <NextPhoto imgArrow="arrowRight" radius="4px 0 0 4px" width="3%" height="80%" position="static" changePhoto={handleRight} />
// //     </div>
// //   );
// // };

// // export default CarouselContainer;


// import { useEffect, useRef, useState } from "react";

// const CarouselContainer = ({
//   width,
//   numberOfCards,
//   infinite,
//   duration,
//   items,
//   setOffset,
// }) => {
//   const [transitionDuration, setTransitionDuration] = useState(0);

//   const initializedRef = useRef(false); // помечаем, что стартовая позиция уже установлена

//   // Ставим offset при первом рендере
//   useEffect(() => {
//     if (!width || width === 0) return;
//     if (!items || items.length === 0) return;

//     if (infinite) {
//       const expected = -width * numberOfCards;
//       console.log("First render -> set initial offset to", expected);
//       setOffset(expected);
//     } else {
//       setOffset(0);
//     }

//     initializedRef.current = true; // после установки стартовой позиции отмечаем, что инициализация выполнена
//   }, [width, items, infinite, numberOfCards, setOffset]);

//   // Включаем анимацию только после инициализации offset
//   useEffect(() => {
//     if (transitionDuration !== 0) return;
//     if (!initializedRef.current) return; // ждём, пока стартовая позиция применена

//     const raf = requestAnimationFrame(() => {
//       console.log("Enabling transitionDuration:", duration);
//       setTransitionDuration(duration);
//     });

//     return () => cancelAnimationFrame(raf);
//   }, [transitionDuration, duration]);

//   return (
//     <div
//       className="carousel-container"
//       style={{
//         transition: `transform ${transitionDuration}ms ease`,
//       }}
//     >
//       {/* тут твои children */}
//     </div>
//   );
// };

// export default CarouselContainer;



// import { useEffect, useRef, useState, forwardRef } from "react";
// import NextPhoto from "../../../../../nextPhoto/NextPhoto";
// import { startAutoPlay, stopAutoPlay, rightElement } from "../../../../../../../mainFunctions/changePhoto";

const CarouselContainer = forwardRef(
  (
    {
      width,
      numberOfCards,
      infinite,
      duration,
      items,
      offset,
      setOffset,
      isAnimating,
      setIsAnimating,
      autoPlayRef,
      handleLeft,
      handleRight,
      onTouchStart,
      onTouchMove,
      onTouchEnd,
      children,
    },
    ref
  ) => {
    const [transitionDuration, setTransitionDuration] = useState(0);
    const initializedRef = useRef(false);

    // Устанавливаем стартовый offset при первом рендере
    useEffect(() => {
      if (!width || width === 0) return;
      if (!items || items.length === 0) return;

      if (infinite) {
        const expected = -width * numberOfCards;
        console.log("First render -> set initial offset to", expected);
        setOffset(expected);
      } else {
        setOffset(0);
      }

      initializedRef.current = true;
    }, [width, items, infinite, numberOfCards, setOffset]);

    // Включаем анимацию только после первого выставления offset
    useEffect(() => {
      if (transitionDuration !== 0) return;
      if (!initializedRef.current) return;

      const raf = requestAnimationFrame(() => {
        console.log("Enabling transitionDuration:", duration);
        setTransitionDuration(duration);
      });

      return () => cancelAnimationFrame(raf);
    }, [transitionDuration, duration]);

    return (
      <div
        className="carousel__Main__Container"
        ref={ref}
        onMouseEnter={() => stopAutoPlay(autoPlayRef)}
        onMouseLeave={() =>
          startAutoPlay({
            autoPlayRef,
            rightElement: () =>
              rightElement({ isAnimating, width, setIsAnimating, setOffset }),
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
            {children}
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
    );
  }
);

export default CarouselContainer;




import { useState, useMemo, useCallback } from "react";
import "./Carousel.scss";
import NextPhoto from "../../../../../nextPhoto/NextPhoto";
import ItemsCarousel from "./itemsCarousel/ItemsCarousel";
import { CarouselContext } from "../../../../../../context/carouselContext";
import { useElementSize } from "../../../../../../../hooks/useElementSize";
import {
  leftElement,
  rightElement,
  stopAutoPlay,
  startAutoPlay,
  handleDotClick,
} from "../../../../../../../mainFunctions/changePhoto";
import { useCarouselItems } from "../../../../../../../hooks/useCarouselItems";
import { useAnimationUnlock } from "../../../../../../../hooks/useAnimationUnlock";
import { useCarouselAutoplay } from "../../../../../../../hooks/useCarouselAutoplay";
import { useCarouselSwipe } from "../../../../../../../hooks/useCarouselSwipe";
import { CarouselIndicators } from "./carouselIndicators/CarouselIndicators";
import CarouselContainer from "./itemsCarousel/carouselContainer/CarouselContainer";
// import CarouselContainer from "./CarouselContainer";

const duration = 300; // Время transition

const Carousel = ({ children, infinite, numberOfCards }) => {
  const [offset, setOffset] = useState(0);
  const [items, setItems] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);

  const [setRef, size] = useElementSize();
  const width = useMemo(
    () => Math.round(size.width / numberOfCards),
    [numberOfCards, size.width]
  );

  const { startUnlock, stopUnlock, resetUnlock } = useAnimationUnlock(
    setIsAnimating,
    duration
  );

  const memoChildren = useMemo(() => children, [children]);
  const childrenLength = memoChildren.length;

  useCarouselItems({
    children: memoChildren,
    infinite,
    width,
    setItems,
    setOffset,
    numberOfCards,
  });

  const { autoPlayRef } = useCarouselAutoplay({
    items,
    width,
    isAnimating,
    setIsAnimating,
    setOffset,
  });

  const handleChange = useCallback(
    (direction) => {
      console.log(`handleChange called: ${direction}`);
      const fn = direction === "left" ? leftElement : rightElement;
      fn({ isAnimating, width, setIsAnimating, setOffset });
      resetUnlock();
    },
    [isAnimating, width, resetUnlock]
  );

  const { onTouchStart, onTouchMove, onTouchEnd } = useCarouselSwipe(handleChange);

  const handleLeft = useCallback(() => handleChange("left"), [handleChange]);
  const handleRight = useCallback(() => handleChange("right"), [handleChange]);

  return (
    <CarouselContext.Provider value={width}>
      <CarouselContainer
        ref={setRef}
        width={width}
        numberOfCards={numberOfCards}
        infinite={infinite}
        duration={duration}
        items={items}
        offset={offset}
        setOffset={setOffset}
        isAnimating={isAnimating}
        setIsAnimating={setIsAnimating}
        autoPlayRef={autoPlayRef}
        handleLeft={handleLeft}
        handleRight={handleRight}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {items}
      </CarouselContainer>

      <CarouselIndicators
        children={memoChildren}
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

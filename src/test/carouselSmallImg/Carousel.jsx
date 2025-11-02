// import React, { useEffect, useState, useMemo, useRef, useCallback } from "react";
// import NextPhoto from "../../elements/components/nextPhoto/NextPhoto";
// import { useElementSize } from "../../hooks/useElementSize";
// import CarouselIndicators from "./carouselIndicators/CarouselIndicators";

// const CarouselSmallImg = ({
//     children,
//     mainProductLength,
//     numberOfItemsInOffsetDiv,
//     padding,
//     timeOut = true,      // включить/выключить автоплей
//     delay = 3000,        // задержка автоплея (ms)
//     indicators = false
// }) => {
//     const [offset, setOffset] = useState(0);
//     const [transitionDuration, setTransitionDuration] = useState(0);
//     const [isAnimating, setIsAnimating] = useState(false);

//     const isAnimatingRef = useRef(isAnimating);
//     useEffect(() => { isAnimatingRef.current = isAnimating; }, [isAnimating]);

//     const timerRef = useRef(null);

//     const [mainSmallImgSize, size] = useElementSize();
//     const step = size.width / numberOfItemsInOffsetDiv + padding;

//     // инициализация — ставим на первый оригинальный слайд (когда есть клон слева)
//     useEffect(() => {
//         if (size.width) {
//             setTransitionDuration(0);
//             setOffset(-step);
//         }
//     }, [size.width, step]);

//     const clearTimer = useCallback(() => {
//         if (timerRef.current) {
//             clearTimeout(timerRef.current);
//             timerRef.current = null;
//         }
//     }, []);

//     // основное движение вправо, используется и вручную, и автоплеем
//     const goRight = useCallback(() => {
//         if (isAnimatingRef.current) return;
//         setIsAnimating(true);
//         isAnimatingRef.current = true;
//         setTransitionDuration(300);
//         setOffset((prev) => prev - step);
//     }, [step]);

//     const goLeft = useCallback(() => {
//         if (isAnimatingRef.current) return;
//         setIsAnimating(true);
//         isAnimatingRef.current = true;
//         setTransitionDuration(300);
//         setOffset((prev) => prev + step);
//     }, [step]);

//     // запускает автоплей через delay, вызывает goRight
//     const startTimer = useCallback(() => {
//         if (!timeOut) return;
//         clearTimer();
//         timerRef.current = setTimeout(() => {
//             // вызываем goRight (оно само проверит isAnimating)
//             goRight();
//         }, delay);
//     }, [timeOut, clearTimer, goRight, delay]);

//     // пользов. обработчики — сбрасывают таймер и запускают движение
//     const handleLeft = useCallback(() => {
//         clearTimer();
//         goLeft();
//     }, [clearTimer, goLeft]);

//     const handleRight = useCallback(() => {
//         clearTimer();
//         goRight();
//     }, [clearTimer, goRight]);

//     // выбор индикатора: ставим позицию, блокируем клики до конца transition
//     const handleSelectIndex = useCallback((index) => {
//         clearTimer();
//         if (isAnimatingRef.current) return;
//         setIsAnimating(true);
//         isAnimatingRef.current = true;
//         setTransitionDuration(300);
//         // тут у тебя клон в начале, поэтому смещение = -(index+1)*step
//         setOffset(-(index + 1) * step);
//     }, [clearTimer, step]);

//     // корректная обработка конца transition — по позиции (после анимации)
//     const handleTransitionEnd = useCallback(() => {
//         const pos = Math.round(-offset / step); // позиция в полной структуре [cloneLast, originals..., cloneFirst]
//         // левый клон (pos === 0) -> телепорт на последний оригинал
//         if (pos === 0) {
//             setTransitionDuration(0);
//             setOffset(-(mainProductLength * step));
//         }
//         // правый клон (pos === mainProductLength + 1) -> телепорт на первый оригинал
//         else if (pos === mainProductLength + 1) {
//             setTransitionDuration(0);
//             setOffset(-step);
//         }

//         setIsAnimating(false);
//         isAnimatingRef.current = false;

//         // перезапускаем таймер автоплея (если включён)
//         startTimer();
//     }, [offset, step, mainProductLength, startTimer]);

//     // старт таймера при монтировании / изменении флага timeOut
//     useEffect(() => {
//         if (timeOut) startTimer();
//         return () => clearTimer();
//     }, [timeOut, startTimer, clearTimer]);

//     // currentIndex для индикаторов (нормализуем через позиции)
//     const currentIndex = useMemo(() => {
//         const pos = Math.round(-offset / step);
//         if (pos === 0) return mainProductLength - 1;
//         if (pos === mainProductLength + 1) return 0;
//         return pos - 1;
//     }, [offset, step, mainProductLength]);

//     return (
//         <div
//             style={{
//                 display: "flex",
//                 flexDirection: "column",
//                 width: "100%",
//                 alignItems: "center",
//                 padding: "0 5px",
//             }}
//         >
//             <div style={{ display: "flex", width: "100%", alignItems: "center" }}>
//                 <NextPhoto
//                     imgArrow="arrowLeft"
//                     radius="0 4px 4px 0"
//                     nextPhoto="prev"
//                     height="100%"
//                     width="45px"
//                     changePhoto={handleLeft}
//                 />
//                 <div
//                     ref={mainSmallImgSize}
//                     style={{
//                         overflow: "hidden",
//                         flex: "1",
//                         margin: "0 5px",
//                     }}
//                 >
//                     <div
//                         style={{
//                             display: "flex",
//                             transition: transitionDuration ? `transform ${transitionDuration}ms ease` : "none",
//                             transform: `translateX(${offset}px)`,
//                         }}
//                         onTransitionEnd={handleTransitionEnd}
//                     >
//                         {children}
//                     </div>
//                 </div>
//                 <NextPhoto
//                     imgArrow="arrowRight"
//                     radius="0"
//                     nextPhoto="next"
//                     height="100%"
//                     width="45px"
//                     changePhoto={handleRight}
//                 />
//             </div>
//             {indicators &&
//                 <CarouselIndicators
//                     length={mainProductLength}
//                     currentIndex={currentIndex}
//                     onSelect={handleSelectIndex}
//                 />
//             }
//         </div>
//     );
// };

// export default CarouselSmallImg;


import  { useEffect } from "react";
import NextPhoto from "../../elements/components/nextPhoto/NextPhoto";
import { useElementSize } from "../../hooks/useElementSize";
import CarouselIndicators from "./carouselIndicators/CarouselIndicators";
import { useCarouselControls } from '../../hooks/useCarouselControls';

const CarouselSmallImg = ({
    children,
    mainProductLength,
    numberOfItemsInOffsetDiv,
    padding,
    timeOut = true,
    delay = 3000,
    indicators = false,
}) => {
    const [mainSmallImgSize, size] = useElementSize();
    const step = size.width / numberOfItemsInOffsetDiv + padding;

    const {
        offset,
        transitionDuration,
        currentIndex,
        handleLeft,
        handleRight,
        handleSelectIndex,
        handleTransitionEnd,
    } = useCarouselControls({ step, mainProductLength, timeOut, delay });

    useEffect(() => {
        if (size.width) {
            handleSelectIndex(0);
        }
    }, [size.width, step, handleSelectIndex]);

    return (
        <div style={{ display: "flex", flexDirection: "column", width: "100%", alignItems: "center", padding: "0 5px" }}>
            <div style={{ display: "flex", width: "100%", alignItems: "center" }}>
                <NextPhoto
                    imgArrow="arrowLeft"
                    radius="0 4px 4px 0"
                    nextPhoto="prev"
                    height="100%"
                    width="45px"
                    changePhoto={handleLeft}
                />
                <div
                    ref={mainSmallImgSize}
                    style={{ overflow: "hidden", flex: "1", margin: "0 5px" }}
                >
                    <div
                        style={{
                            display: "flex",
                            transition: transitionDuration ? `transform ${transitionDuration}ms ease` : "none",
                            transform: `translateX(${offset}px)`,
                        }}
                        onTransitionEnd={handleTransitionEnd}
                    >
                        {children}
                    </div>
                </div>
                <NextPhoto
                    imgArrow="arrowRight"
                    radius="0"
                    nextPhoto="next"
                    height="100%"
                    width="45px"
                    changePhoto={handleRight}
                />
            </div>
            {indicators &&
                <CarouselIndicators
                    length={mainProductLength}
                    currentIndex={currentIndex}
                    onSelect={handleSelectIndex}
                />
            }
        </div>
    );
};

export default CarouselSmallImg;

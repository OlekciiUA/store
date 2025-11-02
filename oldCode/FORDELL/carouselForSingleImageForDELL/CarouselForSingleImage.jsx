import { useState, useEffect } from "react";
import "./CarouselForSingleImage.scss";
import { useElementSize } from "../../../hooks/useElementSize";
import { useCarouselItems } from "../../../hooks/useCarouselItems";
import { useAnimationUnlock } from "../../../hooks/useAnimationUnlock";
import { useCarouselAutoplay } from "../../../hooks/useCarouselAutoplay";
import { useCarouselOffset } from "../../../hooks/useCarouselOffset";
import { useCarouselSwipe } from "../../../hooks/useCarouselSwipe";
import { handleChange, handleDotClick, rightElement, startAutoPlay, stopAutoPlay } from "../../../mainFunctions/changePhoto";
import { CarouselIndicators } from "../productCarousel/carouselCards/productsList/productsListCards/carousel/carouselIndicators/CarouselIndicators";

const duration = 300;
const numberOfCards = 1;

const CarouselForSingleImage = ({ children, infinite }) => {
    const [offset, setOffset] = useState(0);
    const [items, setItems] = useState([]);
    const [transitionDuration, setTransitionDuration] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const [setRef, size] = useElementSize();
    const width = size.width;
    const childrenLength = children.length;

    const { startUnlock, stopUnlock, resetUnlock } = useAnimationUnlock(
        setIsAnimating,
        duration
    );

    useCarouselItems({
        children,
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

    useCarouselOffset({
        infinite,
        items,
        width,
        numberOfCards,
        offset,
        setOffset,
        setTransitionDuration,
    });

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
        handleChange({
            direction: dir,
            isAnimating,
            width,
            setIsAnimating,
            setOffset,
            resetUnlock,
        })
    );

    return (
        <div>
            <div
                ref={setRef}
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
                <div className="carousel__Container__Single__Img">
                    <div
                        className="all__Carousel__Items"
                        style={{
                            width: `${width}px`,
                            transitionDuration: `${transitionDuration}ms`,
                            transform: `translateX(${offset}px)`,
                        }}
                    >
                        {items}
                    </div>
                </div>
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
        </div>
    );
};

export default CarouselForSingleImage;

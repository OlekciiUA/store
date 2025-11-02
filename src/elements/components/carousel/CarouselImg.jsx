import { useEffect } from "react";
import { useElementSize } from "../../../hooks/useElementSize";
import { useCarouselControls } from "../../../hooks/useCarouselControls";
import CarouselIndicators from "./carouselIndicators/CarouselIndicators";
import NextPhoto from "../nextPhoto/NextPhoto";
import './CarouselImg.scss'

let step = 0;

const CarouselImg = ({
    children,
    mainProductLength,
    numberOfItemsInOffsetDiv,
    padding,
    timeOut = true,
    delay = 3000,
    indicators = false,
    buttonNextImg = true,
    insideStep,
}) => {
    const [mainSmallImgSize, size] = useElementSize();

    if (insideStep) step = insideStep;
    else step = size.width / numberOfItemsInOffsetDiv + padding;

    const {
        offset,
        transitionDuration,
        currentIndex,
        handleLeft,
        handleRight,
        handleSelectIndex,
        handleTransitionEnd,
        pauseTimer,
        resumeTimer,
    } = useCarouselControls({ step, mainProductLength, timeOut, delay });

    useEffect(() => {
        if (size.width) {
            handleSelectIndex(0);
        }
    }, [size.width, handleSelectIndex]);

    return (
        <div
            className="main__Div__Carousel__Img"
        >
            <div className="div__Carousel__Img">
                {buttonNextImg &&
                        <NextPhoto
                            imgArrow="arrowLeft"
                            radius="0 4px 4px 0"
                            nextPhoto="prev"
                            height="100%"
                            width="45px"
                            changePhoto={handleLeft}
                        />
                }
                <div
                    ref={mainSmallImgSize}
                    className="main__Div__Carousel__Children"
                    onMouseEnter={pauseTimer}
                    onMouseLeave={resumeTimer}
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
                {buttonNextImg &&
                        <NextPhoto
                            imgArrow="arrowRight"
                            radius="0"
                            nextPhoto="next"
                            height="100%"
                            width="45px"
                            changePhoto={handleRight}
                        />
                }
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

export default CarouselImg;

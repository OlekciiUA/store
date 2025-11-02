

import { useEffect, useState } from 'react';
import NextPhoto from '../../../nextPhoto/NextPhoto';
import ProductCardWithSkeleton from '../../../productCardWithSkeleton/ProductCardWithSkeleton';
import './MainSmallImg.scss';
import { useElementSize } from '../../../../../hooks/useElementSize';

const MainSmallImg = ({
    smallImgArr = [],
    mainImgLength,
    sizeMainContainerImg,
    nameImg,
    showBigImg
}) => {

    const [offset, setOffset] = useState(0);
    const [transition, setTransition] = useState('transform 0.3s ease');
    const [isAnimating, setIsAnimating] = useState(false);

    const [regDivImgSize, size] = useElementSize();

    console.log('size.width = ' + size.width);
    const step = size.width + 15;

    useEffect(() => {
        if (sizeMainContainerImg > 0) {
            setOffset(-step);
        }
    }, [sizeMainContainerImg, step])

    const handleTransitionEnd = () => {
        setIsAnimating(false);

        if (offset <= -step * (mainImgLength + 1)) {
            setTransition('none');
            setOffset(-step);
        }

        if (offset >= 0) {
            setTransition('none');
            setOffset(-step * mainImgLength);
        }
    };

    const goRight = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setTransition('transform 0.3s ease');
        setOffset(prev => prev - step);
    };

    const goLeft = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setTransition('transform 0.3s ease');
        setOffset(prev => prev + step);
    };

    if (!smallImgArr.length) return null;

    console.log('render');
    console.log(offset);

    return (
        <div
            className="main__Img"
            style={{
                maxWidth: `${sizeMainContainerImg}px`,
                minWidth: `${sizeMainContainerImg}px`,
                display: 'flex',
                alignItems: 'center',
            }}
        >
            <div className="position__Arrow__Right">
                <NextPhoto
                    imgArrow="arrowLeft"
                    radius="0"
                    height="100%"
                    width="45px"
                    changePhoto={goLeft}
                />
            </div>

            <div style={{ overflow: 'hidden', margin: '0 10px' }}>
                <div
                    onTransitionEnd={handleTransitionEnd}
                    style={{
                        display: 'flex',
                        width: '100%',
                        transition,
                        transform: `translateX(${offset}px)`,
                    }}
                >
                    {smallImgArr.map((img, index) => (
                        <div key={index}
                            ref={regDivImgSize}
                            style={{
                                padding: '5px 7.5px',
                                cursor: 'pointer',
                                flex: '0 0 auto',
                            }}
                        >
                            <div
                                className={`carousel__Img ${img.img === nameImg ? 'active' : ''}`}
                                style={{
                                    borderRadius: '6px',
                                }}
                                onClick={() => showBigImg(img.img, index)}
                            >
                                <div style={{ width: `${sizeMainContainerImg / 6}px` }}>
                                    <ProductCardWithSkeleton img={img.img} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="position__Arrow__Right">
                <NextPhoto
                    imgArrow="arrowRight"
                    radius="0"
                    height="100%"
                    width="45px"
                    changePhoto={goRight}
                />
            </div>
        </div>
    );
};

export default MainSmallImg;
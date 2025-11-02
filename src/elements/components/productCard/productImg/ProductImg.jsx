import { useClonedItems } from '../../../../hooks/useClonedItems';
import MainBigImg from './newMainBigImg/MainBigImg';
import MainSmallImg from './newMainSmallImg/MainSmallImg';
import { useElementSize } from '../../../../hooks/useElementSize';
import { useState, useEffect } from 'react';

const ProductImg = ({ productImages = [] }) => {
    const [index, setIndex] = useState(0);
    const [currentImg, setCurrentImg] = useState(null);

    const items = useClonedItems(productImages, 5);
    const mainImgLength = productImages.length;
    const [refImageContainer, size] = useElementSize();

    useEffect(() => {
        if (productImages.length > 0) {
            setCurrentImg(productImages[index]?.img || null);
        }
    }, [index, productImages]);

    const handleLeft = () => {
        if (!productImages.length) return;
        setIndex(prev => (prev - 1 + productImages.length) % productImages.length);
    };

    const handleRight = () => {
        if (!productImages.length) return;
        setIndex(prev => (prev + 1) % productImages.length);
    };

    const showBigImg = (name) => {
        const realIndex = productImages.findIndex(img => img.img === name);
        if (realIndex !== -1) {
            setIndex(realIndex);
            setCurrentImg(name);
        }
    };

    return (
        <>
            {productImages.length > 0 && (
                <div
                    className="image__Container"
                    ref={refImageContainer}
                >
                    <div className="main__Big__Img">
                        <MainBigImg
                            handleRight={handleRight}
                            handleLeft={handleLeft}
                            nameImg={currentImg}
                            widthImg={size.width}
                        />
                    </div>

                    <div className="main__Small__Img">
                        <MainSmallImg
                            smallImgArr={items}
                            mainImgLength={mainImgLength}
                            sizeMainContainerImg={size.width}
                            nameImg={currentImg}
                            showBigImg={showBigImg}
                            productImages={productImages}
                        />
                    </div>
                </div>
            )}
        </>
    );
};

export default ProductImg;
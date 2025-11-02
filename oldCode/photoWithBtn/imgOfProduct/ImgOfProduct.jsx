
import { useEffect, useRef, useState } from 'react';
import './ImgOfProduct.scss';
import ZoomSquare from '../../../src/elements/components/productCard/zoomSquare/ZoomSquare';

const ImgOfProduct = ({ photo, setZoomImg, handleCursorMove, setWidthImg, zoomImg, }) => {
    const photoImg = useRef(null);

    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [width, setWidth] = useState({ width: 0 });
    const [zoomSquareWidth, setZoomSquareWidth] = useState(0);

    useEffect(() => {
        if (photoImg.current) {
            setWidthImg(photoImg.current.offsetWidth);
            setWidth(photoImg.current.offsetWidth);
        }
    }, [setWidthImg]);

    const handleMouseEnter = () => {
        setZoomImg(true);
    };

    const handleMouseLeave = () => {
        setZoomImg(false);
    };

    const cursorCoordinates = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        handleCursorMove({ x, y });
        setPosition({ x, y });
    }

    return (
        <div
            className='main__Photo'
            onMouseMove={cursorCoordinates}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >

            {zoomImg && <ZoomSquare position={position} widthImg={width} zoomSquareWidth={zoomSquareWidth} setZoomSquareWidth={setZoomSquareWidth} />}

            <img src={photo} alt="error" ref={photoImg} />
        </div>
    )
}

export default ImgOfProduct;
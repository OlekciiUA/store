import { useRef} from "react";
import ProductCardWithSkeleton from "../../../../productCardWithSkeleton/ProductCardWithSkeleton";


const BigImg = ({ nameImg, setPosition, setZoomImg }) => {

    const photoImg = useRef(null);
    
    const handleMouseEnter = () => {
        setZoomImg(true);
    };

    const handleMouseLeave = () => {
        setZoomImg(false);
    };

    const handleCursorMove = (pos) => {
        setPosition(pos);
    };

    const cursorCoordinates = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        handleCursorMove({ x, y });
        setPosition({ x, y });
    }



    return (
        <>
            <div
                className="carousel__Img"
                style={{ width: '100%', }}
                onMouseMove={cursorCoordinates}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                <ProductCardWithSkeleton img={nameImg} ref={photoImg} />
            </div>
        </>
    )
}

export default BigImg;
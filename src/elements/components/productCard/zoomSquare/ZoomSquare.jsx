import { useEffect, useRef} from "react";

const ZoomSquare = ({ position, widthImg, zoomSquareWidth, setZoomSquareWidth }) => {

    const squareWidth = useRef(null);

    useEffect(() => {
        if (squareWidth.current) {
            setZoomSquareWidth(squareWidth.current.offsetWidth / 2);
        }
    }, [setZoomSquareWidth, zoomSquareWidth])

    const zoomSquare = {
        position: ' absolute',
        width: `${widthImg / 2.5}px`,
        height: `${widthImg / 2.5}px`,
        left: `${position.x}px`,
        top: `${position.y}px`,
        backgroundColor: 'rgba(0, 0, 0, 0.205)',
        transform: 'translate(-50%, -50%)',
    }

    return (
        <div style={zoomSquare} ref={squareWidth} />
    )
}

export default ZoomSquare;
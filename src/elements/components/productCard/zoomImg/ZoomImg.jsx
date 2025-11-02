import { useEffect, useRef, useState } from 'react';
import './ZoomImg.scss';

const ZoomImg = ({ photo, zoomImg, widthImg, position }) => {
  
    const [zoomImgSize, setZoomImgSize] = useState(0);
    const photoSize = useRef(null);

    useEffect(() => {
        if (photoSize.current) {
            const rect = photoSize.current.getBoundingClientRect();
            setZoomImgSize(rect.width);
        }
    }, [zoomImgSize]);

    const divStyle = {
        transform: `translate(-${(position.x * 2.5 - widthImg / 2) <= 0 ?
            0 :
            position.x * 2.5 - widthImg / 2}px, -${(position.y * 2.5 - widthImg / 2) <= 0 ?
                0 :
                position.y * 2.5 - widthImg / 2}px)`,
    }

    return (
        <div
            ref={photoSize}
            className={`zoom__Img ${zoomImg ? 'show__zoom__Img' : 'hide__Zoom__Img'}`}
            style={{ width: `${widthImg}px`, height: `${widthImg}px` }}
        >
            <div className='photo__With__Zoom' >
                <img src={photo} alt="error" style={divStyle} />
            </div>
        </div >

    )
}

export default ZoomImg;
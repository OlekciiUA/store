import { useState } from 'react';
import './MainPhotoOfProduct.scss'
import ImgOfProduct from '../ImgOfProduct';
import ZoomImg from '../zoomImg/ZoomImg';

const MainPhotoOfProduct = ({ photo, widthImg, setWidthImg }) => {
    const [zoomImg, setZoomImg] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleCursorMove = (pos) => {
        setPosition(pos);
    };

    return (
        <div className="main__Photo__Of__Product" >
            <div className='photo__Of__Product'>
                <ImgOfProduct
                    photo={photo}
                    setZoomImg={setZoomImg}
                    setWidthImg={setWidthImg}
                    widthImg={widthImg}
                    handleCursorMove={handleCursorMove}
                    zoomImg={zoomImg}
                />
            </div>

            <ZoomImg
                photo={photo}
                zoomImg={zoomImg}
                position={position}
                widthImg={widthImg}
            />
        </div>
    )
}

export default MainPhotoOfProduct;
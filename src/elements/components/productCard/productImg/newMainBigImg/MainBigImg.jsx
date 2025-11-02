import './MainBigImg.scss';
import NextPhoto from '../../../nextPhoto/NextPhoto';
import ZoomImg from '../../zoomImg/ZoomImg';
import { useState } from 'react';
import BigImg from './bigImg/BigImg';

const MainBigImg = ({ nameImg, handleRight, handleLeft, widthImg }) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [zoomImg, setZoomImg] = useState(false);

    return (
        <>

            <div className='big__Img__Product' >
                <div className='position__Arrow__Left'>
                    <NextPhoto
                        imgArrow="arrowLeft"
                        radius="0 4px 4px 0"
                        nextPhoto="prev"
                        height="20%"
                        width="45px"
                        changePhoto={handleLeft}
                    />
                </div>

                <div className="carousel__Img" style={{ width: '100%', }}>
                    <BigImg nameImg={nameImg} setPosition={setPosition} setZoomImg={setZoomImg} />
                </div>

                <div className='position__Arrow__Right'>
                    <NextPhoto
                        imgArrow="arrowRight"
                        radius="0"
                        nextPhoto="next"
                        height="20%"
                        width="45px"
                        changePhoto={handleRight}
                    />
                </div>

                {zoomImg &&
                    <ZoomImg
                        photo={nameImg}
                        zoomImg={zoomImg}
                        position={position}
                        widthImg={widthImg}
                    />
                }
            </div>
        </>
    );
};

export default MainBigImg;

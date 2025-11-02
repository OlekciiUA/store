import { useState } from 'react';
import NextPhoto from '../../src/elements/components/nextPhoto/NextPhoto';
import MainPhotoOfProduct from '../../src/elements/components/productCard/imgOfProduct/mainPhotoOfProduct/MainPhotoOfProduct';
import './PhotoWithBtn.scss'

const PhotoWithBtn = ({ photo, widthImg, setWidthImg, imgArr, setPhoto
    ,
}) => {

    const [index, setIndex] = useState(0);

    useState(() => {
        setPhoto(imgArr[index]);
    }, [index])

    const changeNextPhoto = () => {
        setPhoto(imgArr[index]);
        setIndex((prevIndex) => (prevIndex + 1) % imgArr.length);
    };

    const changePrevPhoto = () => {
        setIndex((prevIndex) => {
            return prevIndex === 0 ? imgArr.length - 1 : prevIndex - 1
        }
        );
        setPhoto(imgArr[index]);
    };

    return (
        <div className='main__Photo__With__Btn'>
            <NextPhoto
                imgArrow='arrowLeft'
                top='50'
                right='97'
                radius='0 4px 4px 0'
                transformX='50'
                transformY='50'
                nextPhoto='prev'
                width='5%'
                height='20%'
                position='absolute'
                changePhoto={changePrevPhoto}
            />
            <MainPhotoOfProduct photo={photo} widthImg={widthImg} setWidthImg={setWidthImg} />
            <NextPhoto
                imgArrow='arrowRight'
                top='50'
                right='3'
                radius='4px 0 0 4px'
                transformX='50'
                transformY='50'
                nextPhoto='next'
                width='5%'
                height='20%'
                position='absolute'
                changePhoto={changeNextPhoto}
            />
        </div>
    )
}

export default PhotoWithBtn;
import { useEffect, useState } from 'react'
import './ImgCarousel.scss'
import NextPhoto from '../../nextPhoto/NextPhoto';
import SmallPhotos from './smallPhotos/SmallPhotos';

const ImgCarousel = ({ imgArr, setPhoto, photo, widthImg, setImgArr, setSmallIndexPhoto }) => {

    const [items, setItems] = useState(imgArr);
    const [heightCarousel, setHeightCarousel] = useState(0);
    const [addArrow, setAddArrow] = useState(false);

    useEffect(() => {
        if (heightCarousel > widthImg) setAddArrow(true);
        else setAddArrow(false);
    }, [heightCarousel, widthImg])


    const carouselPhoto = (nextPhoto) => {
        if (nextPhoto === 'prev') {
            setItems((prev) => [...prev.slice(1), prev[0]]);
        }
        if (nextPhoto === 'next') {
            setItems((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
        }
        setImgArr(items);
    }

    const borderOfPhoto = () => {
        const border = items.findIndex((el) => photo === el);
        return border;
    }

    return (

        <div
            className='img__Carousel'
            style={{ paddingTop: `${heightCarousel * 0.07}` }}
        >
            {addArrow && <NextPhoto
                imgArrow='arrowTop'
                top='0'
                right='0'
                radius='0 4px 4px 0'
                transformX='0'
                transformY='0'
                imgArr={imgArr}
                nextPhoto='prev'
                width='100%'
                height={`${heightCarousel * 0.05}px`}
                position='relative'
                changePhoto={carouselPhoto}
            />}
            <SmallPhotos
                setPhoto={setPhoto}
                items={items}
                photo={photo}
                // setIndexPhoto={setIndexPhoto}
                setHeightCarousel={setHeightCarousel}
                heightCarousel={heightCarousel}
                setItems={setItems}
                borderOfPhoto={borderOfPhoto}
                setSmallIndexPhoto={setSmallIndexPhoto}
            />

            {addArrow && <NextPhoto
                imgArrow='arrowBottom'
                bottom='0'
                right='0'
                radius='0'
                transformX='0'
                transformY='0'
                imgArr={imgArr}
                nextPhoto='next'
                width='100%'
                height={`${heightCarousel * 0.05}px`}
                position='relative'
                changePhoto={carouselPhoto}
            />}
        </div>
    )
}

export default ImgCarousel;







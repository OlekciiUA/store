import { useEffect, useRef, useState } from "react";


const SmallPhotos = ({ setPhoto, items, setHeightCarousel, heightCarousel, photo,setSmallIndexPhoto }) => {


    const heightImgCarousel = useRef(null);
    const heightPhoto = useRef(null);
    const [loadedStatus, setLoadedStatus] = useState(
        Array(items.length).fill(false)
    );


    useEffect(() => {
        const allLoaded = loadedStatus.every(Boolean);
        if (allLoaded) {
            const { height } = heightImgCarousel.current.getBoundingClientRect();
            setHeightCarousel(height);
        }

    }, [heightCarousel, items.length, loadedStatus, setHeightCarousel]);

    const showBigPhoto = (el,index) => {
        // console.log('el = '+el);
        setPhoto(el);
        // setIndexPhoto(index);
        // console.log(items);        
    }

    const borderOfPhoto = () => {
        const border = items.findIndex((el) => photo === el);
        return border;
    }

    const handleLoad = (index) => {
        setLoadedStatus((prev) => {
            const updated = [...prev];
            updated[index] = true;
            return updated;
        });
    };

    return (
        <div style={{ overflow: 'hidden', padding: '5px' }}>
            <div ref={heightImgCarousel}>
                {items?.map((el, index) => (
                    <div key={index} >
                        <img
                            style={{
                                border: `${index === borderOfPhoto() ? '2px solid green' : 'none'
                                    }`
                            }}
                            ref={heightPhoto}
                            onLoad={() => handleLoad(index)}
                            className='img'
                            src={el}
                            alt="error"
                            onClick={() => showBigPhoto(el, index)}

                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default SmallPhotos;
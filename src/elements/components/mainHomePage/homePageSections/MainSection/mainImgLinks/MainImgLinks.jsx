import { useEffect, useState } from 'react';
import ImgListCards from './imgListCards/ImgListCards';

const MainImgLinks = () => {

    const [imgData, setImgData] = useState([]);

    useEffect(() => {

        const imgFetch = async () => {
            try {
                const img = await fetch("../../../../../../../src/img/homePageImg/img.json");
                if (!img.ok) {
                    throw new Error(`HTTP error! status: ${img.status}`);
                }
                const result = await img.json();
                setImgData(result);
            } catch (e) {
                console.error("Error fetching image data:", e);
            }
        }

        imgFetch();
    }, []);

    return (
        <>{imgData.length > 0 && <ImgListCards
            imgData={imgData}
        />}</>
    )
}

export default MainImgLinks;
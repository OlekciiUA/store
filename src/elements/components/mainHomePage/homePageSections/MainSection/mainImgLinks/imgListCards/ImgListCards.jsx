import { Link } from 'react-router-dom';
import './ImgListCards.scss';
import ProductCardWithSkeleton from '../../../../../productCardWithSkeleton/ProductCardWithSkeleton';
import CarouselImg from '../../../../../carousel/CarouselImg';


const numberOfItemsInOffsetDiv = 1

const ImgListCards = ({ imgData = []}) => {

    const mainItemsLength = imgData.length;
    const items = [imgData[mainItemsLength - 1], ...imgData, imgData[0]];

    return (
        <div className="main__Img">
            <CarouselImg
                mainProductLength={mainItemsLength}
                numberOfItemsInOffsetDiv={numberOfItemsInOffsetDiv}
                padding={0}
                indicators={true}
                buttonNextImg={false}
                timeOut={true}
            >
                {
                    items.map((img, index) => (
                        <Link className="carousel__Img" key={index}>
                            <ProductCardWithSkeleton img={img.img} />
                        </Link>
                    ))
                }
            </CarouselImg>

        </div>
    )
}

export default ImgListCards;
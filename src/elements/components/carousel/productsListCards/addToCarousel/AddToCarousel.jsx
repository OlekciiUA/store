import './AddToCarousel.scss';
import CarouselImg from '../../CarouselImg';
import { useElementSize } from '../../../../../hooks/useElementSize';
import ProductForCarousel from '../../productForCarousel/ProductForCarousel';

const AddToCarousel = ({ items, mainItemsLength, mainItems, numberOfItemsInOffsetDiv }) => {

    const [refSizeImgDiv, size] = useElementSize();
    const width = size.width;

    return (
        <div>
            {items.length > numberOfItemsInOffsetDiv ?
                <CarouselImg
                    mainProductLength={mainItemsLength}
                    numberOfItemsInOffsetDiv={numberOfItemsInOffsetDiv}
                    padding={20}
                    timeOut={true}
                    indicators={true}
                >
                    <div
                        className="carousel__Main__Container show__Carousel"
                        ref={refSizeImgDiv}
                    >
                        {items.map((elem, index) => (
                            <div
                                className='carousel__Card__Div'
                                key={index}
                            >
                                <div
                                    className="carousel__Card"
                                    // key={index}
                                    style={{
                                        width: `${width / numberOfItemsInOffsetDiv}px`,
                                    }}
                                >
                                    <ProductForCarousel product={elem} />
                                </div>
                            </div>
                        ))}
                    </div>
                </CarouselImg>

                :
                <div className="carousel__Main__Container">
                    {mainItems.map((elem, index) => (
                        <div key={index}>
                            <div className="carousel__Card" >
                                <ProductForCarousel product={elem} />
                            </div>
                        </div>
                    ))}
                </div>}
        </div >
    )
}

export default AddToCarousel;
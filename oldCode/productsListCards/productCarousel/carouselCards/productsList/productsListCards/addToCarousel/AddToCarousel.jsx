import './AddToCarousel.scss';
import CarouselImg from '../../../../../../CarouselImg';
import { useElementSize } from '../../../../../../../../../hooks/useElementSize';
import scrollToTop from '../../../../../../../../../mainFunctions/scrollToTop';
import DiscountIndex from '../../../../../../../productsCards/AddNewCard/discountIndex/DiscountIndex';
import ProductsCardsImg from '../../../../../../../productsCards/productsCardsImg/ProductsCardsImg';

const AddToCarousel = ({ items, mainItemsLength, mainItems, numberOfItemsInOffsetDiv }) => {

    const [refSizeImfDiv, size] = useElementSize();
    const width = size.width;

    return (
        <div>
            {items.length > 4 ?
                <CarouselImg
                    mainProductLength={mainItemsLength}
                    numberOfItemsInOffsetDiv={5}
                    padding={10}
                    timeOut={false}
                    indicators={true}
                >

                    <div
                        className="carousel__Main__Container"
                        ref={refSizeImfDiv}
                    >
                        {items.map((elem, index) => (
                            <div
                                className='carousel__Card__Div'
                                key={index}
                            >

                                <div
                                    className="carousel__Card"
                                    key={index}
                                    style={{
                                        width: `${width / numberOfItemsInOffsetDiv}px`,
                                        height: '100%',
                                    }}
                                >
                                    <div
                                        style={{
                                            position: 'relative'
                                        }}
                                    >
                                        <DiscountIndex discount={elem.discountPercentage} />
                                        <ProductsCardsImg product={elem} handleClick={scrollToTop} />
                                    </div>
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
                                <div
                                    style={{
                                        position: 'relative',
                                    }}
                                >
                                    <DiscountIndex discount={elem.discountPercentage} />
                                    <ProductsCardsImg product={elem} handleClick={scrollToTop} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>}
        </div >
    )
}

export default AddToCarousel;
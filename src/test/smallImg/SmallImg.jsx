import './SmallImg.scss';
import { useElementSize } from '../../hooks/useElementSize';
import Carousel from '../carouselSmallImg/Carousel';
import CarouselImg from '../../elements/components/carousel/CarouselImg';


// //  const widthImg = size.width / 5 - 16;
// // size.width = ширина все родительского элемента
// // size.width / 5 = делим на количество элиментов которое должно быть в род эл
// // - 16 = марджин между элементами
// //  size.width / 5 - 16 = узнаем ширину изображения с учетом отстума по бокам


// // setOffset(prev => prev + (widthImg + 32))
// // prev = передыдущие значение offset
// // widthImg + 32 = то сколько нам надо добавить
// // 32 = сумма марджинов с права и лева
// // prev + (widthImg + 32) = возвращаем новый offset



const SmallImg = ({ items = [], mainProductLength }) => {

    const [refSizeImfDiv, size] = useElementSize();

    const width = size.width;

    return (

        <CarouselImg
        mainProductLength={mainProductLength} 
        numberOfItemsInOffsetDid={5} 
        padding={10}
        timeOut={true}
        indicators={true}
        >

            <div
                ref={refSizeImfDiv}
                style={{
                    display: 'flex',
                    width: '100%',
                }}>
                    
                {items.map(elem => (
                    <div
                        style={{
                            width: '100%',
                        }}
                        key={elem.id}
                    >
                        <div
                            style={{
                                padding: '5px',
                            }}
                        >
                            <img src={elem.img} alt="error"
                                style={{
                                    width: `${width / 5}px`,
                                    boxShadow: '0 0 5px black',
                                    borderRadius: "5px",
                                    border: `${elem.img === "https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/1.webp" ? '1px solid red' : ''}`
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>

        </CarouselImg>
    )
}

export default SmallImg;
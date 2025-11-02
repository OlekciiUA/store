
import { useElementSize } from '../../../../../hooks/useElementSize';
import CarouselImg from '../../../carousel/CarouselImg';
import ProductCardWithSkeleton from '../../../productCardWithSkeleton/ProductCardWithSkeleton';
import './MainSmallImg.scss';

const numberOfItemsInOffsetDiv = 5;

const MainSmallImg = ({ smallImgArr = [], mainImgLength, sizeMainContainerImg, nameImg, showBigImg, productImages }) => {

    const [regDivImgSize, size] = useElementSize();

    if (smallImgArr.length === 0 || sizeMainContainerImg === 0) return null;

    const step = size.width + 15;

    return (
        <>
            {smallImgArr.length > 0 &&

                <div>
                    {mainImgLength < 4 ?
                        <div className="small__Img"
                            style={{
                                maxWidth: `${sizeMainContainerImg}px`,
                                minWidth: `${sizeMainContainerImg}px`,
                                justifyContent: 'center'
                            }}
                        >
                            {
                                productImages.map((img, index) => (
                                    <div
                                        key={index}
                                        ref={regDivImgSize}
                                        className='img__Container'
                                    >
                                        <div
                                            className={`carousel__Img ${img.img === nameImg ? 'active' : ''}`}
                                            onClick={() => showBigImg(img.img, index)}
                                        >
                                            <div style={{ width: `${sizeMainContainerImg / numberOfItemsInOffsetDiv}px` }}>
                                                <ProductCardWithSkeleton img={img.img} />
                                            </div>
                                        </div>
                                    </div>
                                ))
                            }
                        </div >
                        :
                        <div className="small__Img"
                            style={{
                                maxWidth: `${sizeMainContainerImg}px`,
                                minWidth: `${sizeMainContainerImg}px`,
                            }}
                        >
                            <CarouselImg
                                mainProductLength={mainImgLength}
                                numberOfItemsInOffsetDiv={numberOfItemsInOffsetDiv}
                                padding={10}
                                indicators={false}
                                buttonNextImg={true}
                                timeOut={false}
                                insideStep={step}
                            >
                                {
                                    smallImgArr.map((img, index) => (
                                        <div
                                            key={index}
                                            ref={regDivImgSize}
                                            className='img__Container'
                                        >
                                            <div
                                                className={`carousel__Img ${img.img === nameImg ? 'active' : ''}`}
                                                style={{
                                                    borderRadius: '6px',
                                                }}
                                                onClick={() => showBigImg(img.img, index)}
                                            >
                                                <div style={{ width: `${sizeMainContainerImg / numberOfItemsInOffsetDiv}px` }}>
                                                    <ProductCardWithSkeleton img={img.img} />
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                }
                            </CarouselImg >
                        </div >
                    }
                </div>
            }
        </>
    )
}

export default MainSmallImg;
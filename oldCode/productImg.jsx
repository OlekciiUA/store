
// import { useEffect, useState } from 'react';
// import ImgCarousel from '../imgCarousel/ImgCarousel';
// import './ProductImg.scss';
// import PhotoWithBtn from './photoWithBtn/photoWithBtn';
// import { useElementSize } from "../../../../hooks/useElementSize";

// const ProductImg = ({ productImages }) => {

//     const [imgArr, setImgArr] = useState([]);

//     const [photo, setPhoto] = useState(imgArr[0]);
//     const [widthImg, setWidthImg] = useState(0);

//     const [imgMainContainerSize, size] = useElementSize();

//     const width = size.width

//     useEffect(() => {
//         setImgArr(productImages);
//     }, [productImages])

//     useEffect(() => { photo }, [photo]);

//     console.log(imgArr);


//     if (imgArr.length === 0) return null;

//     return (
//         <div className='img' style={{ height: `${widthImg}px` }} ref={imgMainContainerSize}>
//             <ImgCarousel
//                 imgArr={imgArr}
//                 setPhoto={setPhoto}
//                 photo={photo}
//                 widthImg={widthImg}
//                 setImgArr={setImgArr}
//                 width={width}
//             />

//             <PhotoWithBtn
//                 photo={photo}
//                 setPhoto={setPhoto}
//                 widthImg={widthImg}
//                 setWidthImg={setWidthImg}
//                 imgArr={imgArr}
//             />
//         </div>

//     )
// }

// export default ProductImg;



// import './ProductImg.scss';
// import { useClonedItems } from '../../../../hooks/useClonedItems';
// import MainBigImg from './newMainBigImg/MainBigImg';
// import MainSmallImg from './newMainSmallImg/MainSmallImg';
// import { useElementSize } from '../../../../hooks/useElementSize';
// import { useState } from 'react';

// const ProductImg = ({ productImages = [] }) => {

//     const [index, setIndex] = useState(0);
//     const [nameImg, setNameImg] = useState(productImages[0].img);

//     const items = useClonedItems(productImages, 5);
//     const mainImgLength = productImages.length;

//     const [refImageContainer, size] = useElementSize();


//     console.log(productImages[productImages.length - 1].img);


//     const handleLeft = () => {
//         if (index === 0) {
//             setNameImg(productImages[productImages.length - 1].img);
//             setIndex(productImages.length - 1)
//         }
//         else {
//             setNameImg(productImages[productImages.length - 2].img);
//             setIndex(prev => prev - 1);
//         }
//     };

//     const handleRight = () => {
//         if (index === productImages.length - 1) {
//             setNameImg(productImages[0].img);
//             setIndex(0)
//         }
//         else {
//             setNameImg(productImages[productImages.length ].img);
//             setIndex(prev => prev + 1);
//         }
//     };


//     return (
//         <div className="image__Container"
//             ref={refImageContainer}
//             style={{
//                 border: '1px solid'
//             }}
//         >
//             <div className='main__Big__Img'  >
//                 <MainBigImg
//                     handleRight={handleRight}
//                     handleLeft={handleLeft}
//                     nameImg={nameImg}
//                 />
//             </div>
//             <div
//                 className='main__Small__Img'
//             >
//                 <MainSmallImg
//                     smallImgArr={items}
//                     mainImgLength={mainImgLength}
//                     sizeMainContainerImg={size.width}
//                     nameImg={nameImg}
//                     setNameImg={setNameImg}
//                     setIndex={setIndex}
//                 />
//             </div>
//         </div>
//     );
// };

// export default ProductImg;


// import './ProductImg.scss';
// import { useClonedItems } from '../../../../hooks/useClonedItems';
// import MainBigImg from './newMainBigImg/MainBigImg';
// import MainSmallImg from './newMainSmallImg/MainSmallImg';
// import { useElementSize } from '../../../../hooks/useElementSize';
// import { useState } from 'react';

// const ProductImg = ({ productImages = [] }) => {

//     const [index, setIndex] = useState(0);
//     const [nameImg, setNameImg] = useState(productImages[0]?.img || '');

//     const items = useClonedItems(productImages, 5);
//     const mainImgLength = productImages.length;

//     const [refImageContainer, size] = useElementSize();


//     const showBigImg = (name, index) => {
//         setNameImg(name);
//         setIndex(index);
//     }

//     const handleLeft = () => {
//         if (!productImages.length) return;

//         setIndex(prevIndex => {
//             let newIndex = prevIndex - 1;

//             if (newIndex < 0) {
//                 newIndex = productImages.length - 1;
//             } else if (newIndex >= productImages.length) {
//                 newIndex = newIndex % productImages.length;
//             }

//             setNameImg(productImages[newIndex].img);
//             return newIndex;
//         });
//     };

//     const handleRight = () => {
//         if (!productImages.length) return;

//         setIndex(prevIndex => {
//             let newIndex = prevIndex + 1;

//             if (newIndex >= productImages.length) {
//                 newIndex = 0;
//             }

//             setNameImg(productImages[newIndex].img);
//             return newIndex;
//         });
//     };

//     return (
//         <>
//             {productImages.length > 0 && <div
//                 className="image__Container"
//                 ref={refImageContainer}
//                 style={{ border: '1px solid' }}
//             >
//                 <div className='main__Big__Img'>
//                     <MainBigImg
//                         handleRight={handleRight}
//                         handleLeft={handleLeft}
//                         nameImg={nameImg}
//                     />
//                 </div>

//                 <div className='main__Small__Img'>
//                     <MainSmallImg
//                         smallImgArr={items}
//                         mainImgLength={mainImgLength}
//                         sizeMainContainerImg={size.width}
//                         nameImg={nameImg}
//                         showBigImg={showBigImg}
//                     />
//                 </div>
//             </div>}
//         </>
//     );
// };

// export default ProductImg;
// import RatingOfProduct from '../rating/Rating';
// import Dimensions from './dimensions/dimensions';
// import './ProductCard.scss'
// import ProductImg from './productImg/ProductImg';
// import QuantitySelection from '../quantitySelection/QuantitySelection';
// import DiscountPercentage from '../discountPercentage/DiscountPercentage';


// const ProductCard = ({ product }) => {



//     const imagesArr = [
//         ...(product?.thumbnail ? [{ id: 1, img: product.thumbnail }] : []),

//         ...(Array.isArray(product?.images)
//             ? product.images.map((image, index) => ({
//                 id: (product?.thumbnail ? 2 : 1) + index, 
//                 img: image,
//             }))
//             : []),
//     ];

//     console.log(imagesArr);


//     return (
//         <div>
//             {/* <div className='product'>
//                 <ProductImg productImages={productImages} />
//                 <div>
//                     <div className='about'>
//                         <h2>{product.title}</h2>
//                         <RatingOfProduct
//                             ratingOfProduct={product?.rating}
//                             reviews={product.reviews.length}
//                             stock={product.stock}
//                             articular={product.meta.barcode}
//                             qrCode={product.meta.qrCode}
//                             availabilityStatus={product.availabilityStatus}
//                         />
//                         <h3 className='product__Price'>
//                             <DiscountPercentage price={product.price} discount={product.discountPercentage} />
//                         </h3>
//                         <div>{product.description}</div>
//                     </div>
//                     <Dimensions dimensions={product.dimensions} category={product.category} />
//                     <QuantitySelection product={product} />
//                     <div>{product.warrantyInformation}</div>
//                 </div>
//             </div> */}
//         </div>
//     )
// }

// export default ProductCard;



import { memo, useMemo } from 'react';
import RatingOfProduct from '../rating/Rating';
import Dimensions from './dimensions/dimensions';
import './ProductCard.scss';
import ProductImg from './productImg/ProductImg';
import QuantitySelection from '../quantitySelection/QuantitySelection';
import DiscountPercentage from '../discountPercentage/DiscountPercentage';
import Delivery from '../delivery/Delivery';

const ProductCard = ({ product }) => {

    const imagesArr = useMemo(() => [
        ...(product?.thumbnail ? [{ id: 1, img: product.thumbnail }] : []),

        ...(Array.isArray(product?.images)
            ? product.images.map((image, index) => ({
                id: (product?.thumbnail ? 2 : 1) + index,
                img: image,
            }))
            : []),
    ], [product?.thumbnail, product?.images]);

    return (
        <div>
            <div className='product'>

                <ProductImg productImages={imagesArr} />
                <div className='main__About__Product'>
                    <div className='about'>
                        <h2>{product.title}</h2>
                        <RatingOfProduct
                            ratingOfProduct={product?.rating}
                            reviews={product.reviews.length}
                            stock={product.stock}
                            articular={product.meta.barcode}
                            qrCode={product.meta.qrCode}
                            availabilityStatus={product.availabilityStatus}
                        />
                        <h3 className='product__Price'>
                            <DiscountPercentage
                                price={product.price}
                                discount={product.discountPercentage}
                            />
                        </h3>
                        <div>{product.description}</div>
                    </div>
                    <Dimensions
                        dimensions={product.dimensions}
                        category={product.category}
                    />
                    <QuantitySelection product={product} />
                    <div>{product.warrantyInformation}</div>
                     <Delivery product={product} />
                </div>
            </div>
        </div>
    );
};

export default memo(ProductCard);

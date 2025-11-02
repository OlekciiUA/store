import './AddNewCard.scss'
import { Link } from 'react-router-dom';

import RatingOfProduct from '../../rating/Rating';
import DiscountPercentage from '../../discountPercentage/DiscountPercentage';
import ProductsCardsImg from '../productsCardsImg/ProductsCardsImg';
import { memo } from 'react';
import scrollToTop from '../../../../mainFunctions/scrollToTop';
import DiscountIndex from './discountIndex/DiscountIndex';

const AddNewCard = ({ product }) => {

    const handleClick = () => {
        scrollToTop();
    };

    return (
        <div className="card">
            {product.discountPercentage > 10 && <DiscountIndex discount={product.discountPercentage} />}
            <ProductsCardsImg product={product} handleClick={handleClick} />
            <Link to={`product/${product.id}`} onClick={handleClick}>
                <h3>{product.title}</h3>
            </Link>
            <DiscountPercentage price={product.price} discount={product?.discountPercentage} />
            <RatingOfProduct ratingOfProduct={product.rating} ratingNumber={product.rating} />
        </div>
    )
}

export default memo(AddNewCard);
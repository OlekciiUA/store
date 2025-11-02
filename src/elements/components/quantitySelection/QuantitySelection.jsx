import { useEffect, useState } from 'react';
import QuantityOfGood from '../quantityOfGood/QuantityOfGood';
import './QuantitySelection.scss';
import BuyBtnProduct from '../buyBtnProduct/BuyBtnProduct';
import AddToWish from '../addToWish/AddToWish';

const QuantitySelection = ({ product }) => {
    const [quantity, setQuantity] = useState(0);

    useEffect(() => {
        setQuantity(product.minimumOrderQuantity);
    }, [product.minimumOrderQuantity]);

    return (
        <div className='quantity__Selection'>
            <QuantityOfGood
                quantity={quantity}
                setQuantity={setQuantity}
                stock={product.stock}
                minimumOrderQuantity={product.minimumOrderQuantity}
            />
            <BuyBtnProduct quantity={quantity} product={product} />
            <AddToWish product={product} />
        </div>
    )
}

export default QuantitySelection;
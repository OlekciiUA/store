import { useEffect, useState } from "react";
import QuantityOfGood from "../../quantityOfGood/QuantityOfGood";


const BasketQuantityOfGood = ({ product }) => {

    const [quantity, setQuantity] = useState(0);

    useEffect(() => {
        setQuantity(product.minimumOrderQuantity)
    }, [product.minimumOrderQuantity]);

    return (
        <QuantityOfGood
            quantity={quantity}
            setQuantity={setQuantity}
            stock={product.stock}
            minimumOrderQuantity={product.minimumOrderQuantity}
        />
    )
}

export default BasketQuantityOfGood;
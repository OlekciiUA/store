import { useEffect, useState } from 'react';
import BasketControlsBtn from '../basketControlsBtn/BasketControlsBtn';
import BasketTable from '../basketTable/BasketTable';
import CartCouponCard from '../cartCouponCard/CartCouponCard';
import EmptyBasket from '../emptyBasket/EmptyBasket';
import './Basket.scss';

export const Basket = ({ basketProducts, id, userId }) => {

    const [products, setProducts] = useState([]);
    const [productsPrice, setProductsPrice] = useState([]);

    useEffect(() => {
        if (basketProducts.length === 0) {
            setProductsPrice([]);
            setProducts([]);
            return;
        }

        setProducts(basketProducts);

        const newPrices = basketProducts.map((element, index) => {
            const effectivePrice =
                element.discountPercentage >= 10
                    ? element.price - (element.price * element.discountPercentage) / 100
                    : element.price;

            return {
                price: Number(effectivePrice.toFixed(2)),
                quantity: element.quantity,
                index,
            };
        });

        setProductsPrice(prev => {
            const isEqual =
                prev.length === newPrices.length &&
                prev.every((obj, i) =>
                    obj.price === newPrices[i].price &&
                    obj.quantity === newPrices[i].quantity &&
                    obj.index === newPrices[i].index
                );

            return isEqual ? prev : newPrices;
        });

    }, [basketProducts, setProductsPrice]);

    return (
        <div>
            {products.length > 0 ?
                <div>
                    <BasketTable products={products} setProductsPrice={setProductsPrice} id={id} setProducts={setProducts} />
                    <BasketControlsBtn setProducts={setProducts} id={id} />
                    <CartCouponCard priceArr={productsPrice} id={id} setProducts={setProducts} userId={userId} />
                </div>
                :
                <EmptyBasket />
            }
        </div>
    )
}

export default Basket;
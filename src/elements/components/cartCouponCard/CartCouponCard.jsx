import { useEffect, useState } from 'react';
import './CartCouponCard.scss';
import Coupon from './coupon/Сoupon';
import CouponTotalPrice from './couponTotalPrice/CouponTotalPrice';

const CartCouponCard = ({ priceArr = [], id, setProducts, userId }) => {

    const [coupon, setCoupon] = useState(null);
    const [allPrice, setAllPrice] = useState(0);
    const [priceWithOutDiscount, setPriceWithOutDiscount] = useState(0);

    useEffect(() => {
        if (priceArr.length > 0) {
            setAllPrice(() => {
                const total = Number(
                    priceArr
                        .map(elem => elem.price * elem.quantity)
                        .reduce((sum, val) => sum + val, 0)
                        .toFixed(2)
                );

                setPriceWithOutDiscount(total)

                if (!coupon || coupon === 'Incorrect Discount Code') {
                    return total;
                }

                const discountValue = Number(String(coupon.discount).replace('%', ''));

                if (!isNaN(discountValue)) {
                    const discountedTotal = total - (total * discountValue) / 100;
                    return Number(discountedTotal.toFixed(2));
                }

                return total;
            });
        }
    }, [coupon, priceArr]);

    return (
        <div className='main__Cart__Coupon'>
            <Coupon setCoupon={setCoupon} />
            <CouponTotalPrice allPrice={allPrice} priceWithOutDiscount={priceWithOutDiscount} id={id} setProducts={setProducts} userId={userId} />
        </div>
    );
};

export default CartCouponCard;

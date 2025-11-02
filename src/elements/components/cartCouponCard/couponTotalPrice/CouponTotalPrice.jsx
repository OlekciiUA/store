import { useState } from "react";
// import { useDeleteCartMutation } from "../../../../store/slices/cartsApi/cartsApi";
import ModalPayment from "../../../modalsWindows/modalPayment/modalPayment";
import ModalConfirm from "../../../modalsWindows/modalConfirm/ModalConfirm";
import ModalPaymentByCreditCard from "../../../modalsWindows/modalPayment/ModalPaymentByCreditCard/ModalPaymentByCreditCard";


const CouponTotalPrice = ({ allPrice, priceWithOutDiscount, id,  userId }) => {

    const [checked, setChecked] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handlerBuy = async () => {
        setIsModalOpen(true)
    }


    return (
        <div className="cart__Total">
            <h3>Cart Total</h3>

            <div className='cart__Total__Price'>
                <p>Subtotal:</p>
                <p>{allPrice} $</p>
            </div>

            <div className='cart__Total__Price'>
                <p>Shipping:</p>
                {allPrice > 1000 ? <p>Free</p> : <p>100 $</p>}
            </div>

            <div>
                <p>Total:</p>
                <div
                    style={{
                        textAlign: 'end'
                    }}
                >
                    <p>{Number(allPrice) + Number(allPrice < 1000 ? 100 : 0)} $</p>
                    {allPrice !== priceWithOutDiscount && checked &&
                        <p
                            style={{
                                color: 'red'
                            }}
                        >Discount with coupon: {(priceWithOutDiscount - allPrice).toFixed(2)}</p>}
                </div>
            </div>

            {allPrice !== priceWithOutDiscount &&
                <div>
                    <p>use coupon</p>
                    <label className="switch">
                        <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => setChecked(!checked)}
                        />
                        <span className="slider"></span>
                        <span className="label-text">
                            {checked ? "Да" : "Нет"}
                        </span>
                    </label>
                </div>
            }

            <div className='card__Btn'>
                <button onClick={handlerBuy}>
                    Process to checkout
                </button>
            </div>

            <div>
                <ModalPayment
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    id={id}

                    userId={userId}
                />
            </div>
        </div >
    )
}

export default CouponTotalPrice;
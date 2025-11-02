import { Link } from "react-router-dom";
import scrollToTop from "../../../../mainFunctions/scrollToTop";
import UserCreditCart from "../../../components/user/userCreditCart/UserCreditCart";
import UserMainProfile from "../../../components/user/userMainProfile/UserMainProfile";



const ModalPaymentByCreditCard = ({ isOpen, onClose, setProducts, setShowConfirm, id, userId }) => {

    // console.log(id);


    if (!isOpen) return null;

    const handlerBuy = async () => {
        setShowConfirm();
        onClose()
        localStorage.removeItem('cart');
        setProducts([]);
    }
    return (
        <div>

            <div className="main__Modal__Backdrop" onClick={onClose} >
                <div
                    className="modal__Content"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div>
                        <div>
                            <h2 className="modal__Title">You credit cart</h2>
                            {id && <UserCreditCart id={id} userId={userId} />}

                        </div>
                        <div>
                            <h2 className="modal__Title">You address</h2>
                            {id && <UserMainProfile id={id} userId={userId} />}
                        </div>
                    </div>
                    <div className="modal__Btn">
                        <button onClick={onClose}>
                            Close
                        </button>
                        <button onClick={() => {
                            handlerBuy();
                            scrollToTop();
                        }}>
                            <Link to={`PaymentForGoods/${userId}`}>
                                Confirm
                            </Link>
                        </button>
                    </div>
                </div >
            </div>
        </div>
    )
}

export default ModalPaymentByCreditCard;
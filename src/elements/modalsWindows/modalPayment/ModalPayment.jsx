import { Link } from 'react-router-dom';
import '../ModalWindow.scss';

const ModalPayment = ({ isOpen, onClose, id, userId }) => {

    // console.log(userId);


    if (!isOpen) return null;

    return (
        <>
            <div className="main__Modal__Backdrop" onClick={onClose} >
                <div
                    className="modal__Content"
                    onClick={(e) => e.stopPropagation()}
                >
                    <h2 className="modal__Title">Deletion confirmation</h2>
                    <div className="modal__Text">
                        <label className="switch">
                            {id &&
                                <div className='modal__Checkbox'>
                                    <input
                                        type='radio'
                                        name="select"
                                        value="cash"
                                    />
                                    <div>
                                        <p>By cash</p>
                                        <img src="../../../../src/img/icons/cash.svg" alt="error" style={{
                                            height: "30px"
                                        }} />
                                    </div>
                                </div>
                            }
                            <div className='modal__Checkbox'>
                                <input
                                    type='radio'
                                    name="select"
                                    value="credit" />
                                <div>
                                    <p>By credit card</p>
                                    <img src="../../../../src/img/icons/creditCard.svg" alt="error" style={{
                                        height: "30px"
                                    }} />
                                </div>
                            </div>
                        </label>
                    </div>

                    <div className="modal__Btn">
                        <button onClick={onClose}>
                            Cancel
                        </button>
                        <button onClick={() => {
                            onClose();
                        }}>
                            <Link to={`PaymentForGoods/${userId},${id}`}>
                                Confirm
                            </Link>
                        </button>
                    </div>


                    <div className="modal__Close__Btn"
                        onClick={onClose}
                    >
                        <img src="../../../../src/img/icons/removeProduct.svg" alt="error" />
                    </div>
                </div>
            </div >
        </>
    )
}

export default ModalPayment;
import scrollToTop from '../../../mainFunctions/scrollToTop';
import '../ModalWindow.scss';


const ModalConfirmDelete = ({ isOpen, onClose, onConfirm, productName }) => {
    if (!isOpen) return null;

    return (
        <div className="main__Modal__Backdrop" onClick={onClose} >
            <div
                className="modal__Content"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 className="modal__Title">Deletion confirmation</h2>
                <p className="modal__Text">
                    {productName
                        ? `Are you sure you want to delete "${productName}" from the cart?`
                        : "Are you sure you want to remove all items from your cart?"}
                </p>

                <div className="modal__Btn">
                    <button onClick={onClose}>
                        Cancel
                    </button>
                    <button onClick={() => {
                        onConfirm();
                        if (!productName) scrollToTop();
                    }}>
                        Delete
                    </button>
                </div>


                <div className="modal__Close__Btn"
                    onClick={onClose}
                >
                    <img src="../../../../src/img/icons/removeProduct.svg" alt="error" />
                </div>
            </div>
        </div>
    );
};

export default ModalConfirmDelete;
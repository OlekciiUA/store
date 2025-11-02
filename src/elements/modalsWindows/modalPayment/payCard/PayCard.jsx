import scrollToTop from "../../../../mainFunctions/scrollToTop";


const PayCard = ({ onClose, onConfirm }) => {

    return (
        <div>



            <div className="modal__Btn">
                <button onClick={onClose}>
                    Cancel
                </button>
                <button onClick={() => {
                    onConfirm();
                    // if (!productName) scrollToTop();
                }}>
                    Delete
                </button>
            </div>
        </div>
    )
}

export default PayCard;
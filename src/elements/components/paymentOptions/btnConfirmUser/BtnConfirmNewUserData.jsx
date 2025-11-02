import './BtnConfirmUser.scss';

const BtnConfirmNewUserData = ({ onConfirm, onCancel, disabled }) => {

    return (
        <div className="main__Div__Btn__Confirm__User">
            <button type="button" onClick={onCancel}>
                Cancel
            </button>

            <button
                type="button"
                onClick={onConfirm}
                disabled={disabled}

                style={{
                    backgroundColor: disabled ? "#aaa" : "",
                    cursor: disabled ? "not-allowed" : "pointer",
                }}
            >
                Confirm
            </button>
        </div>
    );
};

export default BtnConfirmNewUserData;

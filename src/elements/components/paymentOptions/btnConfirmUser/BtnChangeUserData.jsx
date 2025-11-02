import './BtnConfirmUser.scss';

const BtnChangeUserData = ({ setIsChanging, text }) => {

    return (
        <div className="main__Div__Btn__Confirm__User">

            <button
                onClick={() => {
                    setIsChanging(false)
                }}
            >
                {text}
            </button>
        </div>
    )
}

export default BtnChangeUserData;
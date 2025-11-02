import { useState, useMemo, useCallback } from 'react';
import './PaymentOptions.scss';
import '../user/UserDataStyle.scss';
import ConfirmUserAddress from './confirmUserAddress/ConfirmUserAddress';
import ConfirmUserPayment from './confirmUserPayment/ConfirmUserPayment';
import { useNavigate } from 'react-router-dom';
import scrollToTop from '../../../mainFunctions/scrollToTop';
import BtnToPay from './btnToPay/BtnToPay';

const PaymentOptions = ({ mainUser, idCart }) => {
    const navigate = useNavigate();

    const [user, setUser] = useState(mainUser);

    const [disabled, setDisabled] = useState({ address: false, creditCart: false });
    const [saveCard, setSaveCard] = useState({
        address: {
            confirm: true,
        },
        bank: {
            confirm: true,
        },
        profile: {
            confirm: true,
        },
    });

    const goBack = useCallback(() => {
        navigate(-1);
        scrollToTop();
    }, [navigate]);

    const creditCartStyle = useMemo(
        () => ({
            boxShadow: disabled.creditCart
                ? '0 0 5px rgba(255, 204, 1, 0.745)'
                : '0 4px 10px rgba(0, 0, 0, 0.1)',
        }),
        [disabled.creditCart]
    );

    const confirmAddressProps = useMemo(
        () => ({
            user,
            setUser,
            setSaveCard,
            setDisabledMainBtn: setDisabled,
        }),
        [user]
    );

    const confirmPaymentProps = useMemo(
        () => ({
            user,
            setUser,
            setSaveCard,
            setDisabled,
        }),
        [user]
    );

    console.log(saveCard);


    return (
        <div className='main__Payment__Options'>
            <div className='title__Payment__Options'>
                <h3 className='selected__H3'>Check your details!!!</h3>
                <p className='selected' />
            </div>

            <div className='payment__ConfirmUser__Options'>
                <div style={{ padding: 0 }}>
                    <ConfirmUserAddress {...confirmAddressProps} />
                </div>

                <div style={creditCartStyle}>
                    <ConfirmUserPayment {...confirmPaymentProps} />
                </div>
            </div>

            <div className='payment__ConfirmUser__Btn'>
                <button onClick={goBack}>Cancel</button>

                <BtnToPay
                    saveCard={saveCard}
                    oldUser={mainUser}
                    user={user}
                    disabled={disabled}
                    idCart={idCart}
                />
            </div>
        </div>
    );
};

export default PaymentOptions;

import { formatCardNumber } from '../../../../mainFunctions/formatCardNumber';
import BtnChangeUserData from '../../paymentOptions/btnConfirmUser/BtnChangeUserData';
import './UserCreditCart.scss';

const UserCreditCart = ({ user, setIsChanging }) => {

    return (
        <div>
            
            <div className='user__Data__Basket'>
                <div>
                    <p>Card number</p>
                    <p>{formatCardNumber(user.cardNumber)}</p>
                </div>
                <div>
                    <p>Card expire</p>
                    <p>{user.cardExpire}</p>
                </div>
                <div
                style={{
                    marginBottom:'40px'
                }}
                >
                    <p>Card type</p>
                    <p>{user.cardType}</p>
                </div>
            </div>
            <BtnChangeUserData
                setIsChanging={setIsChanging}
                text='Change your credit card'
            />
        </div>
    );
};

export default UserCreditCart;

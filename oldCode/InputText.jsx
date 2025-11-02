


const AddUserCreditCart = ({ user }) => {

    return (
        <div className="add__user__Payment__Style" >
            <h3>You payment options </h3>
            <div className='user__Data__Basket'>
                <div>
                    <p>Card number</p>
                    <input type="phone" placeholder={user.cardNumber} />
                </div>
                <div>
                    <p>Card expire</p>
                    <input type="text" placeholder={user.cardExpire} />
                </div>
                <div>
                    <p>Card type</p>
                    <input type="text" placeholder={user.cardType} />
                </div>
            </div>

        </div>
    )
}

export default AddUserCreditCart;
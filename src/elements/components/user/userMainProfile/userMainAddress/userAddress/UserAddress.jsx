import BtnChangeUserData from "../../../../paymentOptions/btnConfirmUser/BtnChangeUserData";


const UserAddress = ({ user, setIsChanging }) => {

    return (

        <>

            <div className='user__Data__Basket'>
                <div>
                    <p>Country</p>
                    <p>{user.address.country}</p>
                </div>

                <div>
                    <p>Postal code</p>
                    <p>{user.address.postalCode}</p>
                </div>
                <div>
                    <p>State code</p>
                    <p>{user.address.stateCode}</p>
                </div>
                <div>
                    <p>State</p>
                    <p>{user.address.state}</p>
                </div>

                <div>
                    <p>City</p>
                    <p>{user.address.city}</p>
                </div>
                <div>
                    <p>Street</p>
                    <p>{user.address.address}</p>
                </div>


            </div>
            <BtnChangeUserData
                setIsChanging={setIsChanging}
                text='Change your address'
            />
        </>
    )
}

export default UserAddress;
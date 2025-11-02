import BtnChangeUserData from "../../../paymentOptions/btnConfirmUser/BtnChangeUserData";


const UserProfile = ({ user, setIsChanging }) => {


    return (
        <>
            <div className='user__Data__Basket'>
                <div>
                    <p>Phone</p>
                    <p>{user.phone}</p>
                </div>
                <div>
                    <p>First name</p>
                    <p>{user.firstName}</p>
                </div>
                <div>
                    <p>Last name</p>
                    <p>{user.lastName}</p>
                </div>
                <div>
                    <p>Maiden name</p>
                    <p>{user.maidenName}</p>
                </div>
                <div>
                    <p>E-mail</p>
                    <p>{user.email}</p>
                </div>
            </div>

            <BtnChangeUserData
                setIsChanging={setIsChanging}
                text='Change your profile'
            />
        </>
    )
}

export default UserProfile;

import './UserAccount.scss'
import UserLink from './userLink/UserLink';

const UserAccount = () => {


    return (
        <section className='user__Account container'>
            <div className="welcome__User">
                Welcome! name user to change
            </div>
            <div className="user__Data">
                <UserLink />  
            </div>
        </section>
    )
}

export default UserAccount;
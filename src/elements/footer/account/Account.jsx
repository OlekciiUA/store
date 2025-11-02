import { Link } from 'react-router-dom';
import './Account.scss'

const Account = () => {

    return (
        <div className="footer__Info">
            <h3>Account</h3>
            <div>
                <Link to='google.com'>
                My Account
                </Link>
            </div>

            <div>
                <Link to='/LoginUser'>
                Login / Register
                </Link>
            </div>

            <div>
                <Link to='/'>
                Cart
                </Link>
            </div>

            <div>
                <Link to='/Wishlist'>
                Wishlist
                </Link>
            </div>
        </div>
    )
}

export default Account;
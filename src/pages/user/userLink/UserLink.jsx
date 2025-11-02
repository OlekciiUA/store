import { Link, Outlet } from 'react-router-dom';
import './UserLink.scss'

const UserLink = () => {
    return (
        <div className="user__Data">
            <nav className='user__Link'>
                <ul>
                    <Link>
                        Manage My Account
                    </Link>
                    <li>
                        <Link to='UserProfile'>
                            My Profile
                        </Link>
                    </li>
                    <li>
                        <Link to='UserAddressBook'>
                            Address Book
                        </Link>
                    </li>
                    <li>
                        <Link to='UserPaymentOptions'>
                            My Payment Options
                        </Link>
                    </li>
                </ul>
                <ul>
                    <Link>
                        My Orders
                    </Link>
                    <li>
                        <Link to='UserDeliveredOrders'>
                            My Delivered Orders
                        </Link>
                    </li>
                      <li>
                        <Link to='UserOrdersReturn'>
                            My Orders Return
                        </Link>
                    </li>
                    <li>
                        <Link to='UserCancellations'>
                            My Cancellations
                        </Link>
                    </li>
                </ul>
                <ul>
                    <Link to='/WishList'>
                        My WishList
                    </Link>
                </ul>
            </nav>
            <Outlet />
        </div>
    )
}

export default UserLink;
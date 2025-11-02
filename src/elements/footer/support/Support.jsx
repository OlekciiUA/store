import { Link } from 'react-router-dom';
import './Support.scss'


const Support = () => {

    return (
        <div className="footer__Info">
            <h3>Support</h3>
            <div>
                <Link to='google.com'>
                111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.
                </Link>
            </div>

            <div>
                <Link to='mailto:exclusive@gmail.com'>
                exclusive@gmail.com
                </Link>
            </div>

            <div>
                <Link to='tel:+88015-88888-9999'>
                +88015-88888-9999
                </Link>
            </div>
        </div>
    )
}

export default Support;
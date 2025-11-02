import { Link } from 'react-router-dom';
import './QuickLink.scss'


const QuickLink = () => {

    return (
        <div className="footer__Info">
            <h3>QuickLink</h3>
            <div>
                <Link to='/'>
                Privacy Policy
                </Link>
            </div>

            <div>
                <Link to='/'>
                Terms Of Use
                </Link>
            </div>

            <div>
                <Link to='/'>
                FAQ
                </Link>
            </div>

            <div>
                <Link to='/Contact'>
                Contact
                </Link>
            </div>
        </div>
    )
}

export default QuickLink;
import { Link } from 'react-router-dom';
import './NavLinks.scss';



const NavLinks = () => {   

    return (
        <div className='navigate__Links'>

            <div className="nav">
                <Link to='/'>
                    Home
                </Link>
            </div>
            <div className="nav">
                <Link to='/ProductsNav'>
                    Products
                </Link>
            </div>
            <div className="nav">
                <Link to='/Contact'>
                    Contact
                </Link>
            </div>
            <div className="nav">
                <Link to='/About'>
                    About
                </Link>
            </div>

            <div className="nav">
                <Link to='/UserAccount'>
                    UserAccount
                </Link>              
            </div>

            <div className="nav">
                <Link to='/Test'>
                   test
                </Link>              
            </div>
        </div>
    )
}

export default NavLinks;
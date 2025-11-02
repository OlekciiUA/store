import { Link } from 'react-router-dom';
import './Header.scss';
import Search from './search/Search';
import NavLinks from './nav/NavLinks';
import IconsLinks from './iconsLinks/iconsLinks';
import LinkLogo from './linkLogo/LinkLogo';


const Header = () => {

    return (
        <header className='header'>
            <div className="header__Discount">
                <div className="container">
                    <div className='link__Sale'>
                    Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! 
                        <Link to='/Discount'>
                           <b className='under__Line'>ShopNow</b>
                        </Link>
                    </div>
                </div>
            </div>
            <div className="navigate container">
               <LinkLogo />

                <NavLinks />

                <div className='nav__Links'>
                    <Search />
                    <IconsLinks />
                </div>

            </div>
        </header>
    )
}

export default Header;
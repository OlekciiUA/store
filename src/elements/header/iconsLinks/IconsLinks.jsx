import { Link } from "react-router-dom";
import './IconsLinks.scss'
import { useState } from "react";

const IconsLinks = () => {
    const [loginUser, setLoginUser] = useState(false);

    return (
        <div className="nav__Links__Icons">
            <div>
                <Link to='/Wishlist'>
                    <img src="../../../src/img/icons/wishlist.jpg" alt="error" />

                </Link>
            </div>
            <div>
                <Link to='/MainBasket' >
                    <img src="../../../src/img/icons/cart1.jpg" alt="error" />
                </Link>
            </div>

            <div className='login'>
                <Link to={'/LoginUser'}>
                    <img src="../../../src/img/icons/user.jpg" alt="error" />
                </Link>
            </div>


            {loginUser && <ModalsWindowLoginUser setLoginUser={setLoginUser} />}
        </div>
    )
}

export default IconsLinks;
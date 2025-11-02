import { Link } from 'react-router-dom';
import './Employees.scss'
import Twitter from '../../../img/social/Twitter';
import Instagram from '../../../img/social/Instagram';
import Linkedin from '../../../img/social/Linkedin';

const Employees = () => {

    return (
        <div className="employees">
            <div className="cart__Employees">
                <div className="photo__Employees">
                    <img src="../../../../src/img/about/photo/TomCruise.png" alt="error" />
                </div>
                <div className='employees__Content'>
                    <h2>Tom Cruise</h2>
                    <p className='description__Employees'>Founder & Chairman</p>
                    <div className="link__Social__Employees">
                        <Link>
                            <Twitter />
                        </Link>
                        <Link>
                            <Instagram />
                        </Link>
                        <Link>
                            <Linkedin />
                        </Link>
                    </div>
                </div>
            </div>
            <div className="cart__Employees">
                <div className="photo__Employees">
                    <img src="../../../../src/img/about/photo/EmmaWatson.png" alt="error" />
                </div>
                <div className='employees__Content'>
                    <h2>Emma Watson</h2>
                    <p className='description__Employees'>Managing Director</p>
                    <div className="link__Social__Employees">
                        <Link>
                            <Twitter />
                        </Link>
                        <Link>
                            <Instagram />
                        </Link>
                        <Link>
                            <Linkedin />
                        </Link>
                    </div>
                </div>
            </div>
            <div className="cart__Employees">
                <div className="photo__Employees">
                    <img src="../../../../src/img/about/photo/WillSmith.png" alt="error" />
                </div>
                <div className='employees__Content'>
                    <h2>Will Smith</h2>
                    <p className='description__Employees'>Product Designer</p>
                    <div className="link__Social__Employees">
                        <Link>
                            <Twitter />
                        </Link>
                        <Link>
                            <Instagram />
                        </Link>
                        <Link>
                            <Linkedin />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Employees;
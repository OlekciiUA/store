import { Link } from 'react-router-dom';
import './LinkLogo.scss'

const LinkLogo = () => {

    return (
        <div  >
            <Link to='/'>
                <div>
                    <img src="../../../src/img/logo/logo.svg" alt="error" />
                </div>
            </Link>
        </div>

    )
}

export default LinkLogo;
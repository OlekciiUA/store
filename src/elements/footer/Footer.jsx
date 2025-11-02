import './Footer.scss'

import SmallInfo from './smallInfo/SmallInfo';
import Exclusive from './exclusive/Exclusive';
import Support from './support/Support';
import Account from './account/Account';
import QuickLink from './quickLink/QuickLink';
import DownloadApp from './downloadApp/DownloadApp';
import ContactUs from './exclusive/ContactUs';


const Footer = () => {


    return (
        <footer className="footer">

            <div className="footer__Links container">
                <Exclusive />
                <Support />
                <Account />
                <QuickLink />
                <DownloadApp />
            </div>
            <SmallInfo />
        </footer>
    )
}

export default Footer;
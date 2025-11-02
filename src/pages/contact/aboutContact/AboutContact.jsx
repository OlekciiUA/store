import ContactEmail from '../../../img/contact/ContactEmail';
import ContactPhone from '../../../img/contact/ContactPhone';
import './AboutContact.scss';
import { Link } from 'react-router-dom';

const AboutContact = () => {

    return (
        <div className="about__Container">
            <div className="about">
                <div className='container__contact'>
                    <div className='call'>
                        <div className="svg">
                            <ContactPhone />
                        </div>
                        <h4>Call To Us</h4>
                    </div>
                    <div className="link__About">
                        <Link>We are available 24/7, 7 days a week.</Link>
                        <div className='about__Contact'>
                            <p>Phone: </p>
                            <Link to='tel:+8801611112222'>+8801611112222</Link>
                        </div>
                    </div>
                </div>

                <div className='container__contact'>
                    <div className='call'>
                        <div className="svg">
                            <ContactEmail />
                        </div>
                        <h4>Write To US</h4>
                    </div>
                    <div className="link__About">
                        <p>Fill out our form and we will contact you within 24 hours.</p>
                        <div className='about__Contact'>
                            <p>Emails: </p>
                            <Link to='mailto:customer@exclusive.com'>customer@exclusive.com</Link>
                        </div>
                        <div className='about__Contact'>
                            <p>Emails: </p>
                            <Link to='mailto:support@exclusive.com'>support@exclusive.com</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AboutContact;
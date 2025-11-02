import './Contacts.scss';
import AboutContact from './aboutContact/AboutContact';
import ContactForm from './contactForm/ContactForm';

const Contact = () => {

    return (

        <section className='contact container'>
            <AboutContact />
            <ContactForm />
        </section>
    )
}

export default Contact;
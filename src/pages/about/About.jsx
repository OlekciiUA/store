import PageUp from '../../elements/components/pageUp/PageUp';
import './About.scss'
import AboutStore from './aboutStore/AboutStore';
import CardAbout from './aboutStore/cardAbout/CardAbout';
import Employees from './employees/Employees';
import ServiceCard from './serviceCard/ServiceCard';

const About = () => {

    return (
        <div className="about">
            <AboutStore />
            <div className="container">
                <CardAbout />
                <Employees />
                <ServiceCard />
            </div>
            <div style={{ position: ' sticky', right: '2%', bottom: '20px' }} className="btn__Up_Arrow">
                <PageUp />
            </div>
        </div>
    )
}

export default About;
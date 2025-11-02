import './MainHomePage.scss';
import PageUp from '../pageUp/PageUp';
import HomePageSections from './homePageSections/HomePageSections';

const MainHomePage = () => {

    return (
        <div className='container__Body'>
            <div >
                <HomePageSections />
            </div>
            <div style={{
                position: ' sticky',
                right: '2%',
                bottom: '20px',
            }} className="btn__Up_Arrow">
                <PageUp />
            </div>
        </div>
    )
}

export default MainHomePage;
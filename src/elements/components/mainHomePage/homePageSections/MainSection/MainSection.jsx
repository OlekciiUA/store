
import MainImgLinks from './mainImgLinks/MainImgLinks';
import './MainSection.scss'
import SmallNavMainSection from './smallNavMainSection/SmallNavMainSection';

const MainSection = () => {

    return (
        <div className='main__Section__Home__Page'>
            <div >
                <SmallNavMainSection />
            </div>
            <div >
                <MainImgLinks />
            </div>
        </div>
    )
}

export default MainSection;
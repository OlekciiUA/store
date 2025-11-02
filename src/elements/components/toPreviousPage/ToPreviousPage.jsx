import { useNavigate } from 'react-router-dom';
import scrollToTop from '../../../mainFunctions/scrollToTop';

const ToPreviousPage = () => {
    const navigate = useNavigate();

    const goBack = () => {
        navigate(-1);
    };

    return (
        <button onClick={()=>{
            goBack();
            scrollToTop();
        }}>return</button>
    )
}

export default ToPreviousPage;
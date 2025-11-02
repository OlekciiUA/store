import { useContext } from 'react';
import './ItemsCarousel.scss';
import { CarouselContext } from '../../../../../../../context/carouselContext';

const ItemsCarousel = ({ children }) => {

    const width = useContext(CarouselContext)

    return (
        <div style={{
            height: '100%',
            minWidth: width,
            maxWidth: width,
            paddingRight:'15px'
        }}>
            {children}
        </div>
    )
}

export default ItemsCarousel;
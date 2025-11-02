import './CarouselIndicators.scss';

const CarouselIndicators = ({ length, currentIndex, onSelect }) => {
    return (
        <div className='carousel__Indicators'>
            {Array.from({ length: length }).map((_, index) => (
                <div
                    key={index}
                    onClick={() => onSelect(index)}
                    className={`carousel__Indicator ${currentIndex === index ? "active" : ""}`}
                />
            ))}
        </div>
    );
};

export default CarouselIndicators;

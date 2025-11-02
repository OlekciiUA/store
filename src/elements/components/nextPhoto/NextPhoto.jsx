import './NextPhoto.scss'

const NextPhoto = ({ imgArrow, top, right, radius, transformX, transformY, width, height, bottom, position, changePhoto }) => {

    if (!radius) radius = 0;

    const arrow = {
        width: `${width}`,
        height: `${height}`,
        position: `${position}`,
        top: `${top}%`,
        bottom: `${bottom}%`,
        right: `${right}%`,
        borderRadius: `${radius}`,
        boxShadow: '0 0 5px',
        transform: `translate(${transformX}%,-${transformY}%)`,
        overflow: 'hidden'
    }

    return (
        <div
            style={arrow}
            className="arrow__Main"
            onClick={changePhoto}
        >
            <img src={`../../../../src/img/icons/${imgArrow}.svg`} alt="error" />
        </div>
    )
}

export default NextPhoto;
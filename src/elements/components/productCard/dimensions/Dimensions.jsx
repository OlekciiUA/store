import './Dimensions.scss'

const Dimensions = ({ dimensions, category }) => {

    return (
        <div className='dimensions'>
            {dimensions.color && <div>
                <div>
                    Colours:
                    {dimensions.map(({ colorOfProduct }) => (
                        <div className='colorOfProduct'>
                            <input type="radio" name={category} value={colorOfProduct} style={{ background: `${colorOfProduct}` }} />
                        </div>
                    ))}
                </div>

                <div>
                    Size:
                    {dimensions.map(({ sizeOfProduct }) => (
                        <div className='sizeOfProduct'>
                            <input
                                type="radio"
                                name={category}
                                value={sizeOfProduct}
                            >
                                {sizeOfProduct}
                            </input>
                        </div>
                    ))}
                </div>
            </div>}
            <div className='mainSize'>
                <h3>Size:</h3>
                <div className='size'>
                    <div>depth: <i>{dimensions.depth}cm</i></div>
                    <div>height: <i>{dimensions.height}cm</i></div>
                    <div>width: <i>{dimensions.width}cm</i></div>
                </div>
            </div>
        </div>
    )
}

export default Dimensions;
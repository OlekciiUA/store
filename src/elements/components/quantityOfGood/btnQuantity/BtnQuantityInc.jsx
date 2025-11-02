

const BtnQuantityInc = ({ functionOfQuantity, max }) => {

    return (

        <>
            {!max ? <div
                className='div__Btn__Quantity'
                onClick={functionOfQuantity}
            >
                +
            </div>
                :
                <div
                    className='div__Btn__Quantity div__Btn__Quantity__End'
                >
                    +
                </div>
            }
        </>
    )
}

export default BtnQuantityInc;


const BtnQuantityDec = ({ functionOfQuantity, min }) => {

    return (

        <>
            {!min ? <div
                className='div__Btn__Quantity'
                onClick={functionOfQuantity}
            >
                -
            </div>
                :
                <div
                    className='div__Btn__Quantity div__Btn__Quantity__End'
                >
                    -
                </div>
            }
        </>
    )
}

export default BtnQuantityDec;
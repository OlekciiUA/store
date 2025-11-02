import './DiscountPercentage.scss'

const DiscountPercentage = ({ price, discount }) => {

    return (
        <div>
            {discount > 10 ?
                <div className='discount'>
                    <div className='price'>${price}</div>
                    <p>/</p>
                    <div className='discount__Of__Product'>${(price * (100 - discount)/100).toFixed(2)}</div>
                </div> :
                <div>${price}</div>}
        </div>
    )
}

export default DiscountPercentage;

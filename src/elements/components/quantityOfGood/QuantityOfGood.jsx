import BtnQuantityDec from './btnQuantity/BtnQuantityDec';
import BtnQuantityInc from './btnQuantity/BtnQuantityInc';
import './QuantityOfGood.scss';

const QuantityOfGood = ({ quantity, setQuantity, stock, minimumOrderQuantity }) => {

    const inc = () => {
        if (quantity < stock) setQuantity(quantity => quantity + 1);
    }

    const dec = () => {
        if (quantity > minimumOrderQuantity) setQuantity(quantity => quantity - 1);
        else setQuantity(minimumOrderQuantity);
    }

    const handleChange = (e) => {
        if (isNaN(e.target.value)) return;
        else setQuantity(() => {
            if (e.target.value > stock) return stock;
            if (e.target.value < minimumOrderQuantity) return minimumOrderQuantity;
            else return Number(e.target.value)
        });

    };

    return (
        <div className="quantity">
            <BtnQuantityDec functionOfQuantity={dec} min={quantity <= minimumOrderQuantity} />

            <input
                type="text"
                min={minimumOrderQuantity}
                max={stock}
                value={quantity}
                onChange={(e) => handleChange(e)} 
                className='input__Quantity'
            />
            <BtnQuantityInc functionOfQuantity={inc} max={quantity >= stock} />

        </div>
    )
}

export default QuantityOfGood;
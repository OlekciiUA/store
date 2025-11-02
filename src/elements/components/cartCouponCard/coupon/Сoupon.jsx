import { useState } from "react";
import { findOrCreate } from "../../../../store/JSON/findData";

const Coupon = ({ setCoupon }) => {
    const [value, setValue] = useState('');

    const handleChange = (e) => setValue(e.target.value);

    const handleKey = async () => {
        const userCode = value.trimEnd(); 
        const id = userCode.slice(-3);   

        const result = await findOrCreate(userCode, id);

        setCoupon(result);
        setValue('');
    };

    return (
        <div className="cart__Coupon">
            <div className="cart__Coupon__Input">
                <input
                    type="text"
                    placeholder="Coupon Code" 
                    value={value}
                    onChange={handleChange}    
                    onKeyDown={(e) => e.key === 'Enter' && handleKey()}
                />
            </div>

            <div>
                <button onClick={handleKey}>
                    Apply Coupon
                </button>
            </div>
        </div>
    );
};

export default Coupon;

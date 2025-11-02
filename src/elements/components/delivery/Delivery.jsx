import './Delivery.scss';

const Delivery = ({product}) => {

    return (
        <div className='main__Delivery'>
            <div className="delivery">
                <div className="img__Delivery">
                    <img src="../../../../src/img/icons/freeDelivery.svg" alt="error" />
                </div>
                <div>
                    <h4>
                        Free Delivery
                    </h4>
                    <p>{product.shippingInformation}</p>
                </div>
            </div>
            <div className="delivery">
                <div className="img__Delivery">
                    <img src="../../../../src/img/icons/returnDelivery.svg" alt="error" />
                </div>
                <div>
                    <h4>
                        Return Delivery
                    </h4>
                    <p>{product.returnPolicy}</p>
                </div>
            </div>
        </div>
    )
}

export default Delivery;
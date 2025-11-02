import Delivery from '../../../img/about/serviceCard/Delivery';
import Protection from '../../../img/about/serviceCard/Protection';
import Service from '../../../img/about/serviceCard/Service';
import './ServiceCard.scss'

const ServiceCard = () => {

    return (
        <div className='service__Card'>
            <div>
                <Delivery />
                <h3 className='title'>
                    FREE AND FAST DELIVERY
                </h3>
                <p className='description__Service'>Free delivery for all orders over $140</p>
            </div>
            <div>
                <Service />
                <h3 className='title'>
                    24/7 CUSTOMER SERVICE
                </h3>
                <p className='description__Service'>Friendly 24/7 customer support</p>
            </div>
            <div>
                <Protection />
                <h3 className='title'>
                    MONEY BACK GUARANTEE
                </h3>
                <p className='description__Service'>We return money within 30 days</p>
            </div>
        </div>
    )
}

export default ServiceCard;


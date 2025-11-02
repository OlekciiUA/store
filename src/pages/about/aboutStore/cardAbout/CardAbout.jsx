import CustomerActive from '../../../../img/about/cardAbout/CustomerActive';
import ProductsSale from '../../../../img/about/cardAbout/ProductsSale';
import Sale from '../../../../img/about/cardAbout/Sale';
import SalesActive from '../../../../img/about/cardAbout/SalesActive';
import './CardAbout.scss'

const CardAbout = () => {

    return (
        <div className='card__About'>
            <div>
                <SalesActive />
                <h2>10.5k</h2>
                <p>Sales active our site</p>
            </div>

            <div>
                <ProductsSale />
                <h2>33k</h2>
                <p>Monthly Produduct Sale</p>
            </div>

            <div>
                <CustomerActive />
                <h2>45.5k</h2>
                <p>Customer active in our site</p>
            </div>

            <div>
                <Sale />
                <h2>25k</h2>
                <p>Anual gross sale in our site</p>
            </div>
        </div>
    )
}

export default CardAbout;
import './Rating.scss'
import { Rating } from '@mui/material';

const RatingOfProduct = ({ ratingOfProduct, reviews, ratingNumber, stock, articular, qrCode, availabilityStatus }) => {

    const inStock = () => {
        if (stock > 0) return true;
        else return false
    }

    return (
        <div className='title'>
            <div className='rating'>
                {ratingNumber && <div className='product__Rating'>{ratingOfProduct}</div>}
                <Rating name="half-rating-read"
                    // defaultValue={ratingOfProduct} 
                    value={ratingOfProduct ?? 0}
                    precision={0.5} readOnly />
                {reviews && <div className='reviews'>({reviews} reviews)</div>}
                {stock >= 0 && <div className='stock'>
                    |
                    {
                        inStock() ?
                            <div className={availabilityStatus == 'Low Stock' ? 'colorLow' : 'colorIn'} >
                                {availabilityStatus}
                            </div>

                            :
                            <div className='colorNon'>
                                not Available
                            </div>
                    }

                </div>}
            </div>
            {articular && <div className="articular">
                <div>articular: {articular}</div>
                <div className='qr__Code'><p>qrCode:</p> <img src={qrCode} alt="error" /></div>
            </div>}
        </div>
    )
}

export default RatingOfProduct;
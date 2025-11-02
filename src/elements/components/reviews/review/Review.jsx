import { Rating } from "@mui/material";
import ReviewComment from "../reviewComments/ReviewComment";


const Review = ({ review }) => {
    const date = (dateComment) => {
        const userDate = new Date(dateComment).toDateString();
        return userDate;
    }

    // to test the button for collapsing and expanding content
    // const gf = 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Beatae placeat minima dolorum atque eligendi vitae, eos voluptatem quibusdam. Impedit sunt nihil et totam nostrum praesentium. Possimus necessitatibus eaque esse libero                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Beatae placeat minima dolorum atque eligendi vitae, eos voluptatem quibusdam. Impedit sunt nihil et totam nostrum praesentium. Possimus necessitatibus eaque esse libero                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Beatae placeat minima dolorum atque eligendi vitae, eos voluptatem quibusdam. Impedit sunt nihil et totam nostrum praesentium. Possimus necessitatibus eaque esse libero                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Beatae placeat minima dolorum atque eligendi vitae, eos voluptatem quibusdam. Impedit sunt nihil et totam nostrum praesentium. Possimus necessitatibus eaque esse libero                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Beatae placeat minima dolorum atque eligendi vitae, eos voluptatem quibusdam. Impedit sunt nihil et totam nostrum praesentium. Possimus necessitatibus eaque esse libero'

    return (
        <>
            <div className="photo__User">
                <img src="../../../../src/img/icons/userIconReview.svg" alt="error" className="photo" />
            </div>
            <div className='table'>
                <table className='table__Review'>
                    <tbody>
                        <tr>
                            <th>Name:</th>
                            <td>{review.reviewerName}</td>
                        </tr>
                        <tr className='comment__User'>
                            <th>Comment:</th>
                            <td>
                                {/* // to test the button for collapsing and expanding content */}
                                {/* <ReviewComment comment={gf} /> */}
                                <ReviewComment comment={review.comment} />
                            </td>
                        </tr>
                        <tr>
                            <th>Rating:</th>
                            <td><Rating name="half-rating-read" defaultValue={review.rating} precision={0.5} readOnly /> ({review.rating})</td>
                        </tr>
                        <tr>
                            <th>Date:</th>
                            <td>{date(review.date)}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default Review;
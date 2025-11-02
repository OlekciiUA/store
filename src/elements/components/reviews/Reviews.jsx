import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Reviews.scss';
import Review from './review/Review';

const Reviews = ({ reviews = [] }) => {
    const [showAll, setShowAll] = useState(false);
    const [opacity, setOpacity] = useState(1);

    const displayedReviews = showAll ? reviews : reviews.slice(0, 2);

    const toggleShowAll = () => {
        setOpacity(0);

        setTimeout(() => {
            setShowAll(prev => !prev);
            setTimeout(() => {
                setOpacity(1);
            }, 500);
        }, 500);
    };

    return (
        <div >
            <AnimatePresence>
                {displayedReviews.map((review, index) => (
                    <motion.div
                        key={index}
                        className="review"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Review review={review} />
                    </motion.div>
                ))}
            </AnimatePresence>

            {reviews.length > 2 && (
                <button
                    onClick={toggleShowAll}
                    style={{
                        margin: '15px 0  40px 0',
                        opacity: `${opacity}`
                    }}
                >
                    {showAll ? 'Hide' : 'Show more'}
                </button>
            )}
        </div>
    );
};

export default Reviews;

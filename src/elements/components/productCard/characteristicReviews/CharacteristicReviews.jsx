import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Reviews from '../../reviews/Reviews';
import AllCharacteristicOfProduct from '../allCharacteristicOfProduct/AllCharacteristicOfProduct';
import './CharacteristicReviews.scss';

const CharacteristicReviews = ({ characteristic, reviews }) => {
    const [showCharacteristic, setShowCharacteristic] = useState(false);

    const backgroundTitle = (bool) => ({
        backgroundColor: bool ? 'rgba(102, 255, 0, 0.53)' : 'unset'
    });

    const backgroundParagraph = (bool) => ({
        backgroundColor: bool ? 'rgba(255, 166, 0, 0.5)' : 'unset'
    });

    const variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
        exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } }
    };   

    return (
        <div>
            <div className='title__About'>
                <div>
                    <h3
                        className="selected__H3"
                        onClick={() => setShowCharacteristic(false)}
                        style={!showCharacteristic ? backgroundTitle(true) : backgroundTitle(false)}
                    >
                        Main characteristic of product
                    </h3>
                    <p
                        className="selected"
                        style={!showCharacteristic ? backgroundParagraph(true) : backgroundParagraph(false)}
                    />
                </div>
                <div>
                    <h3
                        className="selected__H3"
                        onClick={() => setShowCharacteristic(true)}
                        style={showCharacteristic ? backgroundTitle(true) : backgroundTitle(false)}
                    >
                        Reviews of product
                    </h3>
                    <p
                        className="selected"
                        style={showCharacteristic ? backgroundParagraph(true) : backgroundParagraph(false)}
                    />
                </div>
            </div>

            <div className="animated__section__wrapper">
                <AnimatePresence mode="wait">
                    {showCharacteristic ? (
                        <motion.div
                            key="reviews"
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            variants={variants}
                        >
                            <Reviews reviews={reviews} />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="characteristics"
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            variants={variants}
                        >
                            <AllCharacteristicOfProduct characteristic={characteristic} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default CharacteristicReviews;

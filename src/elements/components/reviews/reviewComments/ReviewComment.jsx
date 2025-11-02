import { useEffect, useRef, useState } from 'react'
import './ReviewComment.scss'
import FilterOn from '../../../../img/icons/filetOn';
import FilterOff from '../../../../img/icons/filetOff';

const ReviewComment = ({ comment }) => {
    const [overflow, setOverflow] = useState(false);
    const [line, setLine] = useState(true);
    const textRef = useRef(null);

    useEffect(() => {

        if (textRef.current) {
            const scrollHeight = textRef.current.scrollHeight;
            const clientHeight = textRef.current.clientHeight;

            if (scrollHeight > clientHeight) {
                setLine(true);
            } else {
                setLine(false);
            }
        }
    }, [comment]);

    return (
        <div className='user__Comment'>
            <div ref={textRef} className={overflow ? 'overflow__On' : 'overflow__Off'}>
                {comment}
            </div>
            {line && <div className='read'
                onClick={() => setOverflow(!overflow)}
            >
                {overflow ? <FilterOn /> : <FilterOff />}
                {!overflow ? <span className='clue'>read in full</span> : <span className='clue'>hide</span>}
            </div>}
        </div>
    )
}

export default ReviewComment;


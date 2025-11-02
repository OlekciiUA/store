import { useEffect, useState } from 'react';
import './FilterProducts.scss';

const FilterProducts = ({ tags, filterTagsArr, setFilterTagsArr, setIsOpen, setBaseSort }) => {
    const [selectedTags, setSelectedTags] = useState([]);

    useEffect(() => {
        if (filterTagsArr) setSelectedTags(filterTagsArr);
    }, [filterTagsArr]);


    const toggleTag = (tag) => {
        setSelectedTags((prev) => {
            const newTags = prev.includes(tag)
                ? prev.filter((t) => t !== tag)
                : [...prev, tag];
            return newTags;
        });
    };

    return (
        <div className='menu__Tags'>
            <div className='tags'>
                {
                    tags.map((el, index) => (
                        <label key={index}
                            className='tag__Btn'
                        >
                            <input
                                type="checkbox"
                                checked={selectedTags.includes(el)}
                                onChange={() => toggleTag(el)}
                            />
                            <p>{el}</p>
                        </label>
                    ))
                }
            </div>
            <div className='btn__Filters'>
                <button
                    onClick={() => {
                        setFilterTagsArr(selectedTags);
                        setIsOpen(false);
                        setBaseSort(p => !p);
                    }}
                >
                    OK
                </button>
                <button
                    onClick={() => {
                        setFilterTagsArr([]);
                        setSelectedTags([]);
                        setIsOpen(false);
                    }}
                >
                    cancel all filters
                </button>
            </div>
        </div>
    )
}

export default FilterProducts;
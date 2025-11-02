import { memo, useEffect, useState, useMemo, useRef } from 'react';
import { useGetSortProductsByTagsQuery } from '../../../../store/slices/productsApi/ProductsApi';
import './Filter.scss';
import FilterProducts from './filterProducts/FilterProducts';
import FilterOpenClose from './filterOpenClose/FilterOpenClose';
import { AnimatePresence, motion } from 'framer-motion';
import { useClickOutside } from '../../../../hooks/useClickOutside';

const Filter = ({ slug, setFilterTags, size, setBaseSort }) => {
    const menuRef = useRef(null);
    const [isOpen, setIsOpen] = useState(false);
    const [tags, setTags] = useState([]);
    const [showFilterBtn, setShowFilterBtn] = useState(false);
    const [heightBtnFilter, setHeightBtnFilter] = useState(0);
    const { data: products } = useGetSortProductsByTagsQuery(slug);

    const [filterTagsArr, setFilterTagsArr] = useState([]);

    useEffect(() => {
        setFilterTagsArr([]);
    }, [slug])

    useEffect(() => {
        if (filterTagsArr.length > 0) {
            setFilterTags(filterTagsArr);
        } else {
            setFilterTags([]);
        }
    }, [filterTagsArr, setFilterTags])

    const uniqueTags = useMemo(() => {
        if (!products?.products) return [];

        const items = products.products;
        const totalProducts = items.length;
        const tagCount = {};
        items.forEach(item => {
            (item.tags || []).forEach(tag => {
                tagCount[tag] = (tagCount[tag] || 0) + 1;
            });
        });

        const filteredTags = Object.keys(tagCount)
            .filter(tag => tagCount[tag] < totalProducts)
            .sort((a, b) => {
                if (tagCount[b] === tagCount[a]) {
                    return a.localeCompare(b);
                }
                return tagCount[b] - tagCount[a];
            });
        return filteredTags;
    }, [products]);

    useEffect(() => {
        if (uniqueTags.length === 0) setShowFilterBtn(false);
        else setShowFilterBtn(true);
        setTags(uniqueTags);
    }, [uniqueTags]);

    useClickOutside(menuRef, () => setIsOpen(false));

    return (
        <div className="filter__Products" ref={menuRef}>
            {showFilterBtn &&
                <div onClick={() => setIsOpen((prev) => !prev)}>
                    <FilterOpenClose
                        isOpen={isOpen}
                        setHeightBtnFilter={setHeightBtnFilter}
                    />
                </div>
            }

            <AnimatePresence mode="wait" initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 200, height: 0 }}
                        animate={{ opacity: 1, y: heightBtnFilter / 2 + 5, height: 'auto' }}
                        exit={{ opacity: 0, y: -200, height: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className={` menu ${isOpen ? 'menu__Visible' : 'menu__Hidden'}`}
                        style={{ width: `${size.width}px` }}
                    >
                        <FilterProducts
                            tags={tags}
                            setFilterTagsArr={setFilterTagsArr}
                            filterTagsArr={filterTagsArr}
                            setIsOpen={setIsOpen}
                            setBaseSort={setBaseSort}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div >
    )
}

export default memo(Filter);
import { FormControl } from "@mui/material";
import FilterOff from "../../../../../img/icons/filetOff";
import FilterOn from "../../../../../img/icons/filetOn";
import './FilterOpenClose.scss'
import { useElementSize } from "../../../../../hooks/useElementSize";
import { useEffect } from "react";

const FilterOpenClose = ({ isOpen, setHeightBtnFilter }) => {

    const [ref, size] = useElementSize();

    useEffect(() => {
        if (size) setHeightBtnFilter(size.height)
    }, [setHeightBtnFilter, size])

    return (
        <FormControl
            size='small'
            sx={{ m: 1, minWidth: 120, margin: 0, position: 'relative', zIndex: 999 }}
            ref={ref}
        >
            <div className="filter" >
                {isOpen ? <FilterOn /> : <FilterOff />}
                <p>Filter</p>
            </div>
        </FormControl >
    )
}

export default FilterOpenClose;
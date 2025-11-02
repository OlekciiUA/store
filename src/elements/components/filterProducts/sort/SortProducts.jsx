import React, { useEffect, useMemo, useState } from "react";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

function SortProducts({ slug, setSortProducts, baseSort }) {
    const [value, setValue] = useState("");

    useEffect(() => {
        setValue("");
    }, [slug]);

    useEffect(() => {
        setValue('')
    }, [baseSort])

    // const base = useMemo(() => ({
    //     skip: 0, slug, sortBy: 'id', order: 'asc'
    // }), [slug]);

    const base = useMemo(() => ({
        sortBy: 'id', order: 'asc'
    }), []);

    const apply = (sortString) => {
        if (!sortString) {
            setSortProducts(base);
            return;
        }
        const [sortBy, order] = sortString.split("-").map(sort => sort.trim());
        setSortProducts({ sortBy, order });
    };

    return (
        <div className="sort">
            <FormControl size="small" sx={{ m: 1, minWidth: 160, p: 0 }}>
                <InputLabel>Sort by</InputLabel>
                <Select
                    value={value}
                    label="Sort by"
                    onChange={(e) => {
                        const sort = e.target.value;
                        setValue(sort);
                        apply(sort);
                    }}
                >
                    <MenuItem value="id-asc"><em>None</em></MenuItem>
                    <MenuItem value="rating-asc">Rating (Low → High)</MenuItem>
                    <MenuItem value="rating-desc">Rating (High → Low)</MenuItem>
                    <MenuItem value="title-asc">Name (A → Z)</MenuItem>
                    <MenuItem value="title-desc">Name (Z → A)</MenuItem>
                    <MenuItem value="price-asc">Price (Low → High)</MenuItem>
                    <MenuItem value="price-desc">Price (High → Low)</MenuItem>
                </Select>
            </FormControl>
        </div>
    );
}

export default SortProducts;

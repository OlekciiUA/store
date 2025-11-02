import { useState } from "react";
import "./ProductCardWithSkeleton.scss";
import { ProductCardSkeletonImage } from "../skeleton/Skeletons";

const ProductCardWithSkeleton = ({ img, name }) => {
    const [loaded, setLoaded] = useState(false);

    return (
        <div className={`product-card ${loaded ? "loaded" : ""}`}>
            {!loaded && (
                <div className="skeleton-wrapper">
                    <ProductCardSkeletonImage />
                </div>
            )}

            <img src={img} alt={name} onLoad={() => setLoaded(true)} />
        </div>
    );
};

export default ProductCardWithSkeleton;

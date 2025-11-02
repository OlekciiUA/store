export const filterStockProduct = (products, type) => {
    return products.filter(
        (p) => p.availabilityStatus?.toLowerCase() === `${type}`.toLowerCase()
    );
};
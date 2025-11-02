
export const sortCategories = (categories) => {
    const groups = {
        Electronics: { name: 'Electronics', img: "CategoryElectronics.png", categories: [] },
        Home: { name: 'Home', img: "categoryHome.svg", categories: [] },
        Groceries: { name: 'Groceries', img: "categoryGrocery.svg", categories: [] },
        ForMen: { name: 'For Men', img: "categoryForMen.svg", categories: [] },
        ForWomen: { name: 'For Women', img: "categoryForWomen.svg", categories: [] },
        Other: { name: 'Other', img: "categoryOther.svg", categories: [] },
    };

    categories.forEach((cat) => {
        const c = cat.slug.toLowerCase();

        if (
            c.includes("phone") ||
            c.includes("laptop") ||
            c.includes("audio") ||
            c.includes("camera") ||
            c.includes("electronics") ||
            c.includes("tablets")
        ) {
            groups.Electronics.categories.push(cat);
        } else if (
            c.includes("groc") ||
            c.includes("skincare") ||
            c.includes("food")
        ) {
            groups.Groceries.categories.push(cat);
        } else if (
            c.includes("home") ||
            c.includes("furniture") ||
            c.includes("decoration") ||
            c.includes("kitchen")
        ) {
            groups.Home.categories.push(cat);
        } else if (c.includes("womens")) {
            groups.ForWomen.categories.push(cat);
        } else if (c.includes("mens")) {
            groups.ForMen.categories.push(cat);
        } else {
            groups.Other.categories.push(cat);
        }
    });

    return Object.entries(groups).map(([type, { img, categories, name }]) => ({
        type,
        img,
        categories,
        name,
    }));
};

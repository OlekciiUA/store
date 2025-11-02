export const getRandomId = (total) => {
    if (total <= 0) return;
    return Math.floor(Math.random() * total);
};
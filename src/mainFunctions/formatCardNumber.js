export const formatCardNumber = (number) => {
    if (!number) return '';
    return number
        .replace(/\D/g, '')
        .replace(/(.{4})/g, '$1 ')
        .trim();
};
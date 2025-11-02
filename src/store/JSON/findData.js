
export async function findOrCreate(code, id, discount, email, create = false) {

    const response = await fetch('/src/store/JSON/coupon.json');
    let jsonData = await response.json();

    if (!create) {
        let found = jsonData.find(
            item =>
                (id && item.id === id) &&
                (code && item.code === code)
        );

        if (!found) return 'Incorrect Discount Code';
        return found;
    }

    if (create) {
        const newId = jsonData.length > 0 ? Math.max(...jsonData.map(o => o.id)) + 1 : 1;

        const newObj = {
            id: newId,
            email: email || '',
            code: code || '',
            discount: discount || '',
            date: new Date().toISOString().split('T')[0]
        };

        jsonData.push(newObj);
        return newObj;
    }
}

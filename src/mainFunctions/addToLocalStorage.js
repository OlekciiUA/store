

const addToLocalStorage = (name, arrToAdd) => {    
    let localArr = [];

    if (!JSON.parse(localStorage.getItem(name))) localStorage.setItem(name, JSON.stringify([arrToAdd]));
    else {
        let localArrProduct = JSON.parse(localStorage.getItem(name));
        if (!localArrProduct.length) {
            if (localArrProduct.id !== arrToAdd.id) {                
                localArr.push(localArrProduct);
                localArr.push(arrToAdd);
            } else localArr = arrToAdd;

        } else {
            const index = localArrProduct.findIndex(product => {
                return product.id === arrToAdd.id
            });
            if (index !== -1) {
                localArrProduct.splice(index, 1, arrToAdd);
                localArrProduct.forEach(product => localArr.push(product));                
            }
            else {
                localArrProduct.forEach(product => localArr.push(product));
                localArr.push(arrToAdd);
            }
        }
        localStorage.setItem(name, JSON.stringify(localArr));
    }    
}

export default addToLocalStorage;
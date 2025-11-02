export async function removeCoupon(code) {
    const response = await fetch('/src/store/JSON/coupon.json');
    let jsonData = await response.json();

    const updatedCoupons = jsonData.filter(item => item.code !== code);

    await fetch('/src/store/JSON/coupon.json', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedCoupons, null, 2),
    });

    console.log(`Сoupon ${code} removed from coupon.json`);
}

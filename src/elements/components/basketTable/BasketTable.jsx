import './BasketTable.scss';
import BasketTableBody from './basketTableBody/BasketTableBody';

const BasketTable = ({ products, setProductsPrice, id, setProducts }) => {

    return (
        <div>
            <table className='basket__Table'>
                <colgroup>
                    <col style={{ width: '35%' }} />
                    <col style={{ width: '15%' }} />
                    <col style={{ width: '15%' }} />
                    <col style={{ width: '15%' }} />
                </colgroup>
                <thead className='basket__Table__Head'>
                    <tr>
                        <th className='basket__Table__Head__Th'>Product</th>
                        <th className='basket__Table__Head__Th'>Price</th>
                        <th className='basket__Table__Head__Th'>Quantity</th>
                        <th className='basket__Table__Head__Th'>Subtotal</th>
                    </tr>
                </thead>

                <tbody className='basket__Table__Body'>
                    {products.map((elem, index) => (
                        <BasketTableBody
                            product={elem}
                            key={index}
                            index={index}
                            setProductsPrice={setProductsPrice}
                            id={id}
                            setProducts={setProducts}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default BasketTable;
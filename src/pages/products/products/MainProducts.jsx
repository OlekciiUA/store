import { useParams } from 'react-router-dom';
import Products from '../../../elements/components/products/Products';
import './MainProducts.scss'

const MainProducts = () => {
    const { slug } = useParams();
    const startSortProducts = {
        sortBy: 'id',
        order: 'asc',
    }

    return (
        <Products startSortProducts={startSortProducts} slug={slug} />
    )
}

export default MainProducts;

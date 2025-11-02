import './AllCharacteristicOfProduct.scss'

const AllCharacteristicOfProduct = ({ characteristic }) => {
    const keys = Object.keys(characteristic);

    return (
        <div className='table'>
            <div style={{ margin: '25px', border: '1px solid' }}>
                <table className='table__Review'>

                    <thead>
                        <tr>
                            <th>Characteristic</th>
                            <th>Values</th>
                        </tr>
                    </thead>
                    <tbody>
                        {keys.map((el, index) => (
                            <tr key={index}>
                                <th>{el}:</th>
                                <td>{characteristic[el]}</td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>
        </div >

    )
}

export default AllCharacteristicOfProduct
import { useParams } from "react-router-dom";
import { useGetUserByIdQuery } from "../../store/slices/usersApi/usersApi";
import PaymentOptions from "../../elements/components/paymentOptions/PaymentOptions";


const PaymentForGoods = () => {

    const { userId } = useParams();
    const idArr = userId.split(',');

    const { data: user, isLoading, isError } = useGetUserByIdQuery(idArr[0]);

    if (isLoading) return <h1>Loading...</h1>;
    if (isError) return <h1>Error loading user</h1>;

    return (

        <div className="container">
            <PaymentOptions mainUser={user} idCart={idArr[1]} />
        </div >
    )
}

export default PaymentForGoods;
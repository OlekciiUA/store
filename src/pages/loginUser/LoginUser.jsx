// import IconButtonWithBadge from '../../elements/components/btn/Btn';
import CreateLoginUser from './createLoginUser/CreateLoginUser';
import LoginPCScreen from './loginPCScreen/LoginPCScreen';
import './LoginUser.scss';

import { useState } from 'react';


const LoginUser = () => {
    const [userLogin, setUserLogin] = useState(true)

    return (
        <div className='main__Login__User'>
            {!userLogin && <CreateLoginUser setUserLogin={setUserLogin} />}
            {userLogin && <LoginPCScreen setUserLogin={setUserLogin} />}            
        </div>
    )
}

export default LoginUser;
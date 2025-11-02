// import { TextField } from '@mui/material';
import './LoginPCScreen.scss'
import { Link } from 'react-router-dom';
import InputCreate from '../../../elements/components/inputs/InputCreate';


const LoginPCScreen = ({ setUserLogin }) => {

    const arrLoginUser = [
        {
            id: 'LU1',
            type: 'email',
            title:'E-mail',
            required: 'Email is required',
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Invalid email format'
        },
        {
            id: 'LU2',
            type: 'password',
            title:'Password',
            required: 'Password is required',
            // value: '8',
            message: 'Minimum 8 characters'
        }
    ]

    return (
        <div className='login__Container container'>
            <div className='login__User'>
                <h2>Log in to Exclusive</h2>
                <div>
                    Enter your details below
                </div>

                <InputCreate
                    arrOfInputs={arrLoginUser}
                    btnValue='Log In'
                    btnClassname='btn__Login'
                    variant="standard" 
                    />
                <div className='links'>
                    <div>
                        <Link >Forget Password?</Link>
                    </div>
                    <div onClick={() => setUserLogin(false)}>
                        <Link>register</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoginPCScreen;
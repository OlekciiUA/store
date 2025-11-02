import './CreateLoginUser.scss';
import { TextField } from '@mui/material';

import { Link } from 'react-router-dom';


const CreateLoginUser = ({ setUserLogin }) => {

    return (
        <div className='login__Container container'>
            <div className='login__User'>
                <h2>Create an account</h2>
                <div>
                    Enter your details below
                </div>
                <form>
                    <TextField
                        label="Name"
                        variant="standard"
                        pattern='Name'
                    />

                    <TextField
                        label="Email"
                        variant="standard"
                        pattern='Email or Phone Number'
                    />

                    <TextField
                        label="Password"
                        variant="standard"
                        pattern='Password'
                    />
                    <TextField
                        label="Confirm password"
                        variant="standard"
                        pattern='Repeat password'
                    />

                </form>
                <button className='btn__Login'>Create Account</button>
                <div className='links'>
                    <div>
                        <p>Already have account?</p>
                    </div>
                    <div onClick={() => setUserLogin(true)}>
                        <Link>Log in</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CreateLoginUser;
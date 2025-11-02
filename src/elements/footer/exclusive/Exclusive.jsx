import React from 'react';

import { TextField } from '@mui/material';
import './Exclusive.scss'
import ContactUs from './ContactUs';

const Exclusive = () => {


    return (
        <div >
            <h3 className='h3__Logo'>Exclusive</h3>
            <div className='subscribe'>Subscribe</div>
            <div>
                <p className='first__Order'>Get 10% off your first order</p>
                <ContactUs />
            </div>
        </div>
    )
}

export default Exclusive;
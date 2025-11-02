import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Button, TextField } from '@mui/material';

const ContactUs = () => {
    const form = useRef();

    // const templateParams = {
    //     name: "user_email",
    //     email:'email',
    //     to_name: 'John Doe',
    //     from_name: 'Jane Doe',
    //     subject: 'Hello from EmailJS',
    //     message: `This is a test email sent using EmailJS! ${generatePromoCode(8)}`
    // };

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
            .sendForm('service_kvfcwm9', 'template_sutppjl',  form.current, {
                publicKey: 'oUTHQF_7q2wHWl-fj',
            })
            .then(
                () => {
                    console.log('SUCCESS!');
                },
                (error) => {
                    console.log('FAILED...', error.text);
                },
            );
    };


    function generatePromoCode(length) {
        const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let code = '';
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * chars.length);
            code += chars[randomIndex];
        }

        return code;
    }

    return (
        <div>
            <form ref={form} onSubmit={sendEmail} className='footer__Input__Email'>
                <TextField
                    name="user_email"
                    message={`${generatePromoCode(8)}`} 
                    id="outlined-basic"
                    placeholder="Enter your email"
                    variant="filled"
                    // className='f'
                    sx={{ input: { color: 'hsl(0, 0.00%, 100.00%)', padding: '3px' } }}
                    color="error"
                />
                <Button type="submit" value="Send" className='arrow__Img' name='dd'>
                    <svg width="22" height="20" viewBox="0 0 22 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.91196 9.9998H2.99996L1.02296 2.1348C1.0103 2.0891 1.00259 2.04216 0.999959 1.9948C0.977959 1.2738 1.77196 0.773804 2.45996 1.1038L21 9.9998L2.45996 18.8958C1.77996 19.2228 0.995959 18.7368 0.999959 18.0288C1.00198 17.9655 1.0131 17.9029 1.03296 17.8428L2.49996 12.9998" stroke="#FAFAFA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </Button>
            </form>
        </div>
    );
};

export default ContactUs;
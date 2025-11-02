import './ContactForm.scss';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

const ContactForm = () => {

    return (
        <div className="form">
            <Box
                component="form"
                sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
                noValidate
                autoComplete="off"
            >
                <div className='contact__Text__Field'>
                    <div className='contact__input'>
                        <TextField
                            required
                            id="filled-required"
                            label="Your Name"
                            variant="filled"

                        />
                        <TextField
                            required
                            id="filled-required"
                            label="Your Email"
                            variant="filled"
                        />
                        <TextField
                            required
                            id="filled-required"
                            label="Your Phone"
                            variant="filled"
                            type='tel'
                        />
                    </div>

                    <div className='textarea'>
                        <TextField
                            id="standard-multiline-static"
                            label="Your Massage"
                            multiline
                            rows={6}
                            variant="filled"
                        />
                    </div>
                </div>
            </Box>
            <div className="btn__Contact">
                <button >Send Massage</button>
            </div>
        </div>
    )
}

export default ContactForm;
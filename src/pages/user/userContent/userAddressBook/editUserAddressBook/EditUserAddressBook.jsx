
import InputCreate from "../../../../../elements/components/inputs/InputCreate";
import './EditUserAddressBook.scss'

const EditUserAddressBook = ({ editAddressBook }) => {

    const arrUserAddressBook = [
        {
            id: 'EUAB1',
            type: 'text',
            label: 'Your Full Name',
            title: 'Full Name',
            required: 'Full name is required',
            value: '6',
            message: 'Invalid Full name format',
            required: true
        },
        {
            id: 'EUAB2',
            type: 'tel',
            label: 'Your Phone Number',
            title: 'Phone Number',
            required: 'Phone number is required',
            value: /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/,
            message: 'Invalid phone number format',
            required: true
        },
        {
            id: 'EUAB3',
            type: 'text',
            label: 'Your Address',
            title: 'Address',
            required: 'Address is required',
            value: '',
            message: 'Invalid address',
            required: true
        },
        {
            id: 'EUAB4',
            type: 'text',
            label: 'Your Province',
            title: 'Province',
            required: 'Province is required',
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Invalid province',
            required: true
        },
        {
            id: 'EUAB5',
            type: 'text',
            label: 'Your District',
            title: 'District',
            required: 'District is required',
            value: '',
            message: 'Invalid district',
            required: true
        },

        {
            id: 'EUAB6',
            type: 'number',
            label: 'Your Postcode',
            title: 'Postcode',
            required: 'Postcode is required',
            value: /^\d{5}(-\d{4})?$/,
            message: 'Invalid postcode',
            required: false
        },
        {
            id: 'EUAB7',
            type: 'text',
            label: 'Your Floor/Unit number',
            title: 'Floor/Unit number',
            required: 'Floor/unit number is required',
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Invalid floor/unit number'
        },
    ]

    return (
        <div className="form">
            <div className="close">
                <p onClick={editAddressBook}>X</p>
            </div>
            <InputCreate
                arrOfInputs={arrUserAddressBook}
                btnValue='Save Changes'
                someFunction={editAddressBook}
                fullWidth='fullWidth'
            />
        </div>
    )
}

export default EditUserAddressBook
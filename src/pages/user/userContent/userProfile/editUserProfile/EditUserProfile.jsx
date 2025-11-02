
import InputCreate from "../../../../../elements/components/inputs/InputCreate";


const EditUserProfile = ({ editAddressBook }) => {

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

export default EditUserProfile;
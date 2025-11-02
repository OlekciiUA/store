import './UserAddressBook.scss'
import { useState } from "react";
import RedRectangle from '../../../../elements/components/redRectangle/RedRectangle';
import DataUserAddressBook from './dataUserAddressBook/DataUserAddressBook';
import EditUserAddressBook from './editUserAddressBook/EditUserAddressBook';

const UserAddressBook = () => {

    const [addressBookEdit, setAddressBookEdit] = useState(false);

    const editAddressBook = () => {
        setAddressBookEdit(!addressBookEdit)
    }

    return (
        <div className='user__Data__Content'>
            <div className='red__Rectangle__Flex'><RedRectangle/><h2 className='address__Book__Title'>My Address Book</h2></div>
            {addressBookEdit ? <EditUserAddressBook
                setAddressBookEdit={setAddressBookEdit}
                editAddressBook={editAddressBook}
            />
                :
                <DataUserAddressBook />
            }
            {!addressBookEdit && <button onClick={editAddressBook}>Edit new address</button>}
        </div >
    )
}

export default UserAddressBook;
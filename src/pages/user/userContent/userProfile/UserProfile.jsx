import { useState } from "react";
import DataUserProfile from "./dataUserProfile/DataUserProfile";
import EditUserProfile from "./editUserProfile/EditUserProfile";
import RedRectangle from "../../../../elements/components/redRectangle/RedRectangle";
import './UserProfile.scss'

const UserProfile = () => {

    const [addressBookEdit, setAddressBookEdit] = useState(false);

    const editAddressBook = () => {
        setAddressBookEdit(!addressBookEdit)
    }



    return (

        <div className='user__Data__Content'>
            <div className='red__Rectangle__Flex'><RedRectangle /><h2 className='address__Book__Title'>My Profile</h2></div>
            {addressBookEdit ? <EditUserProfile
                setAddressBookEdit={setAddressBookEdit}
                editAddressBook={editAddressBook}
            />
                :
                <DataUserProfile />
            }
            {!addressBookEdit && <button onClick={editAddressBook}>Edit new address</button>}
        </div >

    )
}

export default UserProfile;
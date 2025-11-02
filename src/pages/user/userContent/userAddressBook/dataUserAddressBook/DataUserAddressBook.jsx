


const DataUserAddressBook = () => {


    return (
        <div className="user__Class__Card">
            <div >
                <div className='address__Data'>
                    <h4 className="user__Title__Data">Full Name:</h4>
                    <p className="data">Full Name:</p>
                </div>
                <div className='address__Data'>
                    <h4 className="user__Title__Data">Address:</h4>
                    <p className="data">Address</p>
                </div>
                <div className='address__Data'>
                    <h4 className="user__Title__Data">Phone Number:</h4>
                    <p className="data">Phone Number:</p>
                </div>
                <div>
                    <div className='user__Data__Btn'>
                        <button className='btn__Edit'>Edit</button>
                        <button className='btn__Delete'>Delete</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DataUserAddressBook;
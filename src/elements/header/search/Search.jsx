import { Link } from 'react-router-dom';
import './Search.scss'
import { useState } from 'react';

const Search = () => {
    const [userSearch, setUserSearch] = useState('');

    const v = () => {
        console.log(1);
        setUserSearch('');
    }

    return (

        <div className="search">
            <div>
                <input
                    value={userSearch}
                    type="text"
                    placeholder='What are you looking for?'
                    onKeyDown={(e) => {
                        if (e.code === 'Enter' && e.target.value.trim() !== '') v()
                    }}
                    onChange={(e) => {
                        setUserSearch(e.target.value);
                    }}
                />
            </div>
            <div>
                <div
                   onClick={()=>{
                    if(userSearch!=='')v()
                   }}
                >
                <img src="../../../../src/img/icons/search.png" alt="error" />
            </div>
        </div>
        </div >
    )
}

export default Search;
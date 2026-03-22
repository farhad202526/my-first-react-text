import React from 'react';

const Link = ({route}) => {
    return (
        <li className='mr-10 mx-4 hover:bg-amber-500 p-2 rounded-xl'>
            <a href={route.path}>{route.name}</a>
        </li>
       
           
            
       
    );
};

export default Link;
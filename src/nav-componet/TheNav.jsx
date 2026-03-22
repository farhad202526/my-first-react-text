import React, { useState } from 'react';
import Link from './link';
import { Menu, X } from 'lucide-react';




const NavDate = [
  {
    id: 1,
    name: "Home",
    path: "/",
    dateAdded: "2026-01-10"
  },
  {
    id: 2,
    name: "Dashboard",
    path: "/dashboard",
    dateAdded: "2026-02-15"
  },
  {
    id: 3,
    name: "Projects",
    path: "/projects",
    dateAdded: "2026-03-01"
  },
  {
    id: 4,
    name: "Inventory",
    path: "/inventory",
    dateAdded: "2026-03-12"
  },
  {
    id: 5,
    name: "Profile",
    path: "/profile",
    dateAdded: "2026-03-19"
  }
];

const TheNav = () => {

    const [open, setopen]=useState(false);
    const links = NavDate.map(route=><Link key={route.id} route={route}></Link>)
    return (
       <nav className='flex justify-between mt-10 w-11/12 mx-auto items-center'>
        
        <samp className='flex  gap-1 ' onClick={()=>setopen(!open)}>

            {

            open? 
            <X className='md:hidden'></X>:
            <Menu className='md:hidden'></Menu>

            }
        
        <ul className={`md:hidden absolute  duration-1000 ${open?` mt-9`: ` -mt-65`} `}>
            {links}
            </ul>

            <h1 className='font-bold '>This is navber </h1>
        </samp>
       
           <ul className=' md:flex gap-2.5 mt-4 hidden'>
             {
                links
            }
           </ul>


{/* 
            {
                NavDate.map(link=> <li className='mr-10'>  <a href={link.path}>{link.name}</a></li> )
            } */}
            


            <button>sing in</button>
     

       </nav>
    );
};

export default TheNav;
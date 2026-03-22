import { CircleCheckBig } from 'lucide-react';
import React from 'react';


const PriceingCrad = ({priceing}) => {
    const {name,price,duration,features,popular} = priceing;
     
    return (
        <div className='flex flex-col border-4 border-sky-500 p-6 justify-center  rounded-2xl bg-amber-700'>
            <div>
                <h1 className='text-6xl'> {name}</h1>

                <h4 className='text-3xl mb-2'> ${price}</h4>
                {popular && <span className='bg-amber-400 p-1 mt-1 rounded-2xl text-green-400 text-3xl font-bold'>Most Pupolar</span>}
                <h2 className='text-green-500 text-4xl'>{duration}</h2>
                
            </div>
            {/* boody crad  */}
            <div className='bg-amber-400 px-6 py-2 rounded-2xl flex-1'>
                {/* <p line-clamp-2>{features}</p> */}
                {
                  features.map(fettt=><p className='flex gap-2 mt-5 text-red-950'><CircleCheckBig></CircleCheckBig> {fettt}</p> )
                }
            
            </div>

            <button className="btn w-full mt-2 rounded-2xl">subscrib</button>
            
        </div>
    );
};

export default PriceingCrad ;
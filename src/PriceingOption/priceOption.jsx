import React, { use } from 'react';
import PriceingCrad from '../componet/priceingCrad/priceingCrad';

const PriceOption = ({PricePromise}) => {
    const PriceDate =use(PricePromise)

    return (
        <div>
            <h2 className='text-6xl'>Get Ouer Membership</h2>
            <div className='grid md:grid-cols-2  lg:grid-cols-3 gap-6'>
                {
                    PriceDate.map(priceing=> <PriceingCrad
                         key={priceing.id}
                         priceing={priceing}></PriceingCrad>)
                }
            </div>
            
        </div>
    );
};

export default PriceOption;
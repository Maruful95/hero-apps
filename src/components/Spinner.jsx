import React from 'react';
import logoImg from "../assets/logo.png"

const Spinner = () => {
    return (
        <div className='py-50 flex items-center justify-center col-span-4'>
            <img className='w-20 animate-spin' src={logoImg} alt="" />
        </div>
    );
};

export default Spinner;
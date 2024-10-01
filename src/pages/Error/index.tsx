import React from 'react';
import { MdArrowCircleLeft } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

const Error: React.FC = () => {
    const navigate = useNavigate();
  return (
    <div className='w-full h-screen bg-red-700 flex flex-col content-center items-center justify-center gap-6'>
        <h1 className='text-9xl text-white font-black'>404</h1>
        <h2 className='text-white text-6xl font-bold'>Page not found</h2>
        <button onClick={()=> navigate(-1)}>
            <MdArrowCircleLeft size={60} color='#FFFF' />
        </button>
    </div>
  );
}

export default Error;

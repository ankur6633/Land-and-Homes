import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Rocket } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

const Advertisement = () => {
  const navigate = useNavigate();
  return (
    <div>
      <Header/>
      <div className='flex items-center justify-center h-[70vh]'>
        <h1 className='text-5xl font-bold border px-10 py-3 flex gap-5 rounded-2xl'>Cooming Soon <Rocket className=' h-15 w-auto'/> </h1>
      </div>
      <Footer/>
    </div>
  )
}

export default Advertisement

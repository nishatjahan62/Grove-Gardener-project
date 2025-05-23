import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Header/Navbar';
import Footer from '../Components/Footer/Footer';
import { Toaster } from 'react-hot-toast';

const MainLayout = () => {
    return (
    <>
        <Toaster></Toaster>
        <div className='font-[lora]'>
            <Navbar></Navbar>
            <div className='min-h-[calc(100vh-415px)]'> <Outlet></Outlet></div>
           
            <Footer></Footer>
        </div>
        </>
    );
};

export default MainLayout; 
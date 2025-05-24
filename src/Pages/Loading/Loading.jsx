import React from 'react';

const Loading = () => {
    return (
        <div className='flex justify-center items-center text-3xl space-x-1 min-h-screen'>
            <span className="loading loading-infinity loading-sm text-green-300"></span>
<span className="loading loading-infinity loading-md text-green-400"></span>
<span className="loading loading-infinity loading-lg text-green-500"></span>
<span className="loading loading-infinity loading-xl text-green-600"></span>
<span className="loading loading-infinity loading-2xl text-green-700"></span>
        </div>
    );
};

export default Loading;
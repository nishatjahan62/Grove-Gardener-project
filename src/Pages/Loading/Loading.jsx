import React from 'react';

const Loading = () => {
    return (
        <div className='flex justify-center items-center text-5xl space-x-1 min-h-screen'>
            <span className="loading loading-infinity  text-green-300"></span>
<span className="loading loading-infinity  text-green-400"></span>
<span className="loading loading-infinity  text-green-500"></span>
<span className="loading loading-infinity  text-green-600"></span>
<span className="loading loading-infinity  text-green-700"></span>
        </div>
    );
};

export default Loading;
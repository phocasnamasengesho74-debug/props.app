import React from 'react'

const ManyComponets = () => {
    return (
        <div className='grid grid-cols-3 ml-20 gap-5'>
                <div className="relative w-[350px] h-[300px] rounded-lg overflow-hidden">
                    <h1 className='font-bold leading-15'>General House Cleaning</h1>
                    <p className='leading-5'>Routine cleaning of living spaces, including dusting, vacuuming, and surface cleaning</p>
                    <img
                        src="https://assets.nicepagecdn.com/11a8ddce/6400102/images/2148465001.jpg"
                        alt=""
                        className="w-full h-full object-cover bg-gray-400"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white text-lg font-bold">
                    </div>
                </div>
            <div className='relative w-[350px] h-[300px] rounded-lg overflow-hidden'>
                <h1 className='font-bold'>Deep Cleaning</h1>
                <p>Routine cleaning of living spaces, including dusting, vacuuming, and surface cleaning</p>
                <img className='w-full h-full object-cover' src="https://assets.nicepagecdn.com/11a8ddce/6400102/images/17830.jpg" alt="" />
                <div className="absolute inset-0 flex items-center justify-center bg-white/60 text-white text-lg font-bold">
                </div>
            </div>
            <div>
                <h1 className='font-bold'>Move-In/Move-Out Cleaning</h1>
                <p>Routine cleaning of living spaces, including dusting, vacuuming, and surface cleaning</p>
                <img style={{ width: "200px", height: "150px", }} src="https://assets.nicepagecdn.com/11a8ddce/6400102/images/2148818423.jpg" alt="" />
            </div>
        </div>

    )
}

export default ManyComponets

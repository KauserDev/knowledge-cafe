import Profile from '../assets/Profile.png'
import hederimg from '../assets/header.jpg'

const Headers = () => {
    return (
        <div>
            <div className='flex justify-between items-center mt-2 p-2 border-b-1 text-gray-200 lg:mx-30 mx-2'>
                <h4 className='lg:text-2xl md:text-xl text-lg font-bold text-black'>
                    Knowledge Cafe
                </h4>
                <img className='lg:w-12 md:w-10 w-8' src={Profile} alt="" />
            </div>
            <div className='mt-4 lg:mx-30 mx-2 mb-5 '>
                <img className='rounded-md' src={hederimg} alt="" />
            </div>
        </div>
    );
};

export default Headers;
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination'; // Import this if using pagination
import { FiGift } from "react-icons/fi";
import { IoStatsChartSharp } from "react-icons/io5";
import { SiApacheecharts } from "react-icons/si";
import { RiBankLine } from "react-icons/ri";
import { RiProductHuntLine } from "react-icons/ri";





import { Navigation } from 'swiper/modules';

const DashboardBoxex = () => {
  return (
    <div className="w-full px-4 py-4">
      <Swiper
        slidesPerView={4}
        spaceBetween={10}
        navigation={true} 
        modules={[Navigation]}
        className="dashboardBoxexSlider"
      >
        <SwiperSlide>
            <div className='box p-5 rounded-md cursor-pointer bg-[#0000ff] hover:bg-[#1818ff] border border-[rgba(0,0,0,0.1)] flex items-center gap-4'>
                    <FiGift className='text-[40px] text-[#fff]' />
                <div className='info w-[70%] items-center gap-3'>
                    <h3 className='text-[#fff]'>New orders</h3>
                    <p className='text-[#fff]'>1,3990</p>
                </div>
                <IoStatsChartSharp className='text-[50px] text-[#fff]' />
            </div>
        </SwiperSlide>

         <SwiperSlide>
            <div className='box p-5 rounded-md cursor-pointer hover:bg-[ #59e9f7] bg-[#10b4c4] border border-[rgba(0,0,0,0.1)] flex items-center gap-4'>
                    <SiApacheecharts className='text-[40px] text-[#fff]' />
                <div className='info w-[70%] items-center gap-3'>
                    <h3 className='text-[#fff]'>Sales</h3>
                    <p className='text-[#fff]'>1,3990</p>
                </div>
                <IoStatsChartSharp className='text-[50px] text-[#fff]' />
            </div>
        </SwiperSlide>

         <SwiperSlide>
            <div className='box p-5 rounded-md cursor-pointer hover:bg-[#f85b3b] bg-[#ff2b00] shadow-md border border-[rgba(0,0,0,0.1)] flex items-center gap-4'>
                    <RiBankLine  className='text-[40px] text-[#fff]' />
                <div className='info w-[70%] items-center gap-3'>
                    <h3 className='text-[#fff]'>Revenue</h3>
                    <p className='text-[#fff]'>1,3990</p>
                </div>
                <IoStatsChartSharp className='text-[50px] text-[#fff]' />
            </div>
        </SwiperSlide>

          <SwiperSlide>
            <div className='box p-5 rounded-md cursor-pointer hover:bg-[#8bf587] bg-[#5DC759] shadow-md border border-[rgba(0,0,0,0.1)] flex items-center gap-4'>
                    <RiProductHuntLine className='text-[40px] text-[#fff]' />
                <div className='info w-[70%] items-center gap-3'>
                    <h3 className='text-[#fff]'>Total Products</h3>
                    <p className='text-[#fff]'>1,3990</p>
                </div>
                <IoStatsChartSharp className='text-[50px] text-[#fff]' />
            </div>
        </SwiperSlide>
       
      </Swiper>
    </div>
  );
};

export default DashboardBoxex;

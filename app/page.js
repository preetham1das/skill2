import React from 'react';

export default function Home() {
  return(
    <div className="bg-blue-200 min-h-screen w-full h-full dark:bg-black">
 <div className="h-auto max-4 md:mx-[500px ] flex flex-col items-center bg-black rounded-t-xl rounded-b-none relative">

     <div className=' bg-yellow-950 h-[80px] w-[90%] mt-[5px]  flex flex-wrap md:flex-nowrap flex-row  justify-center md:justify-start items-center rounded-lg px-2 shadow-lg
     dark:bg-black dark:shadow-red-100 dark:text-white
     '>
     <img src="https://themehealer.com/php-template/crank-php/assets/images/resources/logo-1.png" className=" right-1 h-[50px] w-[180px] mx-[10px] rounded-full"/>
      <div className=' text-white font-bold ml-[10px] md :ml[30px]  text-sm mx-2 '>AI</div>
      <div className=' text-white font-bold ml-[10px] md :ml[30px] text-sm mx-2 '>Shop</div>
      <div className=' text-white font-bold ml-[10px] md :ml[30px] text-sm mx-2 '>Detail</div>
      <div className=' text-white font-bold ml-[10px] md :ml[30px] text-sm mx-2 '>Contact</div>
     </div>
     <div className="flex flex-col md:lex-row w-full justify-between items-center mt-10 px-6 md:px-12 space-y-6 md:space-y-0 ">
      
      <div className="flex flex-col">
      <div className=" text-white font-bold text-4xl md:text-5xl leading-snug">Where Quality Is A  <br></br>service Meets The Road
      <br></br><span className="text-orange-500" >Drive on Road Now</span></div>
      <div className=' text-white text-2px text-lg mt-[20px]'>Car Service is essential for maintaining the performance and<br></br>longtivity of your vehicles. From all changes car service.</div><br></br>
 <div className="flex space-x-4  mt-6">

            <div className=" text-white w-[150px] h-[40px] border-2 border-red-500 rounded-md flex items-center justify-center cursor-pointer hover:bg-red-500 transition-all ">
               Start Now
            </div>

            <div className="flex flex-row mt-4">

              <div className="bg-white w-[60px]  h-[60px] rounded-full"></div>
      </div>
      </div>
      </div>

      <div className='mt-10 md:mt-0'>
         <img src="https://themehealer.com/php-template/crank-php/assets/images/resources/main-slider-img-2.jpg" className="max-w-[300px] h-auto rounded-lg"/>
      </div>
          </div>
          <div className="  flex flex-row  w-full justify-around items-center ">
     <div className="bg-white flex flex-row h-auto w-[90%] justify-around items-center absolute bottom-[-40px]   rounded-md shadow-white shadow-md  border-2 bordercolor-black  mt-[60px] space-x-2">
      <div className='font-extrabold text-2xl md:text-4xl text-black'>600+</div>
      <div className='font-extrabold text-2xl md:text-4xl text-black'>2K+</div>
      <div className='font-extrabold text-2xl md:text-4xl text-black'>53+</div>
      <div className='font-extrabold text-2xl md:text-4xl text-black'>3K+</div>
      </div>
     
     </div>
     </div>
    <div className='text-black font-bold text-4xl mt-[50px] flex justify-center items-center dark:text-white'>
  Services
</div>

<div className="flex flex-col md:flex-row sapce-y-8 md:space-y-0 md:space-x-10  justify-around items-center mt-[100px] mx-4 md:mx-[150px] dark:bg-black dark:border-white darkm:text-white">

  {/* Card 1 */}
  <div className='  flex flex-col items-center justify-center w-full md:w-[300px] h-[300px] rounded-md border-2 border-black hover:bg-gradient-to-b hover:from-red-500 hover:to-blue-900 hover:text-white transition-all duration-500'>
    <div className='bg-indigo-400 w-[80px] h-[80px] rounded-full mx-2'></div>
    <div className='font-bold text-lg mt-2'>
      Transformation Advising
    </div>
    <div className='text-center px-4 text-xs'>
      Car service is essential for maintaining the performance and longevity of your vehicle. From oil changes Car service
    </div>
  </div>

  {/* Card 2 */}
  <div className='  flex flex-col items-center justify-center w-full md:w-[300px] h-[300px] rounded-md border-2 border-black hover:bg-gradient-to-b hover:from-orange-500 hover:to-blue-900 hover:text-white transition-all duration-500'>
    <div className='bg-indigo-400 w-[80px] h-[80px] rounded-full mx-2'></div>
    <div className='font-bold text-lg mt-2'>
      Easy Drive Maintenance
    </div>
    <div className='text-center px-4 text-xs'>
      Car service is essential for maintaining the performance and longevity of your vehicle. From oil changes Car service
    </div>
  </div>

  {/* Card 3 */}
  <div className='flex flex-col items-center justify-center w-full md:w-[300px] h-[300px] rounded-md border-2 border-black hover:bg-gradient-to-b hover:from-green-500 hover:to-blue-900 hover:text-white transition-all duration-500'>
    <div className='bg-indigo-400 w-[80px] h-[80px] rounded-full mx-2'></div>
    <div className='font-bold text-lg mt-2'>
      Elite Auto Service
    </div>
    <div className='text-center px-4 text-xs'>
      Car service is essential for maintaining the performance and longevity of your vehicle. From oil changes Car service
    </div>
    </div>
</div>

       
  <div className="flex flex-col md:flex-row mt-100px px-4 md:px-[150px] space-y-8 md:space-y-0">       
        <div className="mt-5 font-semibold text-gray-800 p-1 space-y-3 text-lg right-11">
            <div> Fast and Reliable Car Care Your Car Our Priority</div>
            <div> Free with Our Services Care for Your Car</div>
           <div> Top-notch Care for Your Vehicle</div>
           <div> Expert Service for Your Vehicle</div>
           <div> Your Trusted Car Service Provider</div>
          </div>
        
        <div className="relative mt-5 md:mt-10 flex justify-center md:justify-end w-full ">
          <img
            src="https://themehealer.com/php-template/crank-php/assets/images/resources/about-one-img-1.jpg"
            alt="Car service"
            className=" rounded-3xl w-full max-w-[500px] h-auto "
          />

          <div className="absolute bottom-1 right-3 bg-red-600 text-white rounded-xl p-2 w-[180px] ">
            <div className="text-md font-bold">Auto Mechanic Shop</div>
            <p className="text-sm mt-1">
              Car service is essential for maintaining the performance and longevity of your vehicle.
            </p>
     </div>
    
          </div>
     </div>
      <div className="bg-black mt-16 p-5 rounded-b-sm flex flex-wrap justify-center items-center gap-6">
        <p className=" text-white font-semibold text-2xl">Spotify</p>
        <p className=" text-white font-semibold text-2xl">Gizmodo</p>
        <p className=" text-white font-semibold text-2xl">Coinbase</p>
        <p className=" text-white font-semibold text-2xl">Slack</p>
        <p className=" text-white font-semibold text-2xl">DropBox</p>
     </div>
      </div>
     
  )
  }
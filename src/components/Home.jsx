import React, { useState } from 'react';
import Logo from './../assets/netflix.svg';
import Bg from './../assets/bg.jpg';
import Card from './Card';
import Row from './Row';
import { trendingList, cardData, faqData } from './Data';

function Home() { 

  const [active, setActive] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null); // NEW STATE

  return (
    <div>

      {/* HERO SECTION */}
      <div className="relative h-screen bg-black py-10 px-20 max-sm:px-7">
        
        <div
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0) 70%, rgba(0, 0, 0, 0.7)), url(${Bg})`,
            opacity: 0.3
          }}
          className="absolute inset-0 bg-cover bg-center z-0"
        />

        <div className="relative z-10">
          <div className="flex flex-row justify-between items-center">
            <img className="w-[150px]" src={Logo} alt="Logo" />
            <button className="text-white font-bold px-4 py-2 rounded-md bg-red-600 hover:bg-red-700">
              Sign In
            </button>
          </div>

          <div className="mt-20 grow">
            <h1 className="text-white font-bold text-6xl text-center">
              Unlimited movies, TV<br />shows, and more
            </h1>
            <p className="text-center text-[#e0e0e0] text-xl mt-4 font-medium">
              Starts at USD 2.99. Cancel anytime.
            </p>

            <div className="flex justify-center mt-6 gap-2">
              <input
                placeholder="Email address"
                type="text"
                className="w-[400px] h-[50px] text-white px-5 bg-transparent border border-gray-500 rounded-md focus:outline-none"
              />
              <button className="text-white text-xl font-bold h-[50px] w-[200px] bg-red-600 hover:bg-red-700 rounded-md">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* TRENDING SECTION */}
      <div className="bg-black py-10 px-20 max-sm:px-7">
        <p className="text-white text-2xl font-medium ">Trending Now</p>
        
        <div className='flex flex-row justify-between mt-6 px-10 max-sm:overflow-scroll max-sm:gap-7 max-sm:justify-start max-sm:px-0'>
          {trendingList.map((item, index) => (
            <img 
              key={index} 
              className='rounded-xl cursor-pointer hover:scale-105 transition'
              src={item}
              alt="movie"
              onClick={() => setSelectedMovie(item)} // CLICK ADDED
            />
          ))}
        </div>

        <p className="text-white text-2xl mt-20 font-medium ">More Reasons to Join</p>
        <div className='mt-6 flex flex-row justify-center flex-wrap gap-10'>
          {cardData.map((item, index)=>(<Card key={index} data={item}/>))}
        </div>
      </div>

      {/* FAQ SECTION */}
      <div className="bg-black py-10 px-20 max-sm:px-7">
        <p className="text-white text-2xl font-medium ">Frequently Asked Questions</p>
        <div className='mt-6 flex gap-3 flex-col'>
          {faqData.map((item, index) => (
            <Row
              isActive={index === active} 
              key={index}
              data={item}
              onClick={() => { index === active ? setActive(null) : setActive(index); }} 
            />
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <div className='px-20 max-sm:px-7 py-10 bg-black'>
        <p style={{color:'rgba(255, 255, 255, 0.7)'}} className='text-center'>
          Netflix Clone – Developed by Mrunalini 🚀
        </p>
      </div>

      {/* POPUP MODAL */}
      {selectedMovie && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50">
          <div className="bg-[#111] p-6 rounded-lg text-center relative">
            
            <img 
              src={selectedMovie} 
              alt="Selected Movie" 
              className="w-[300px] rounded-lg"
            />

            <button 
              onClick={() => setSelectedMovie(null)}
              className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default Home;

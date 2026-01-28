import { useState } from 'react';
import { useApp } from './AppContext';

export default function Number({ length }) {
  const { gameNum, setGameNum, idx, setIdx } = useApp()
  function getNum(randomNum, index) {
    if (gameNum === null) {
      setGameNum(randomNum);
      setIdx(prev => {
        return [...prev, index];
      });
    }
    if (randomNum === gameNum) {
      setIdx(prev => {
        return [...prev, index];
      });
    }
  }
  return (
    <div className="grid grid-cols-5 grid-rows-2 gap-2 place-items-center mt-[1.92em]">
      {[...Array(length)].map((_, index) => {
        index = index + 1;
        let randomNum = Math.ceil(Math.random() * 10);
        return (
          <div
            key={index}
            className={`${idx.includes(index) ? `bg-[#59E391]` : `bg-white`} w-[2.223em] h-[2.223em] flex justify-center items-center rounded-lg font-main font-bold shadow-sm/30`}
            onClick={() => getNum(randomNum, index)}
          >
            {idx.includes(index) ? gameNum : randomNum}
          </div>
        );
      })}
    </div>
  );
}

import { useState } from 'react';
import Number from './components/Number';
import { useApp } from './components/AppContext';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';

function App() {
  const [roll, setRoll] = useState(null);
  const { idx } = useApp();
  const { width, height } = useWindowSize();

  function handleRoll() {
    setRoll(prev => {
      return !prev;
    });
  }
  return (
    <>
      {idx.length === 10 ? <Confetti width={width} height={height} recycle={ false } /> : ''}
      <div className="w-full h-screen flex justify-center items-center">
        <div className="w-[20em] h-[20em] rounded-2xl bg-[#F5F5F5] text-center p-[2.16em]">
          <h1 className="font-main font-bold text-[25.6px] text-[#2B283A]">
            Tenzies
          </h1>
          <p className="font-main font-light text-[#4A4E74] text-[13.11px]">
            Roll until all dice are the same. Click each die to freeze it at its
            current value between rolls.
          </p>
          <Number length={10} />
          <button
            className="mt-[1.6em] border w-[5.76em] h-[2.24em] rounded-xl bg-[#5035FF] font-main font-bold text-white text-[16.38px]"
            onClick={handleRoll}
          >
            {idx.length === 10 ? 'New Game' : 'Roll'}
          </button>
        </div>
      </div>
    </>
  );
}

export default App;

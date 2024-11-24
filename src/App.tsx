import { useState } from 'react';
import Header from './components/Header.tsx';
import './App.css';

export default function App() {
  const [count1, setCountUp1] = useState(0);
  const [count2, setCountBy2] = useState(1);
  const setCount2 = () => {
    setCountBy2(count2 * 2);
  }
  return (
    <div>
      <Header subject="テスト" message="state/props & more..." visible={true} />
      <button className='counter-common counter1' onClick={() => setCountUp1(count1+1)}>
        <p>【+1】{count1}</p>
      </button>
      <button className='counter-common counter2' onClick={setCount2}>
        <p>【x2】{count2}</p>
      </button>
    </div>
  )
}
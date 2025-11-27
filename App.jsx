import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const [lastResetValue, setLastResetValue] = useState(null);
  const [resetCount, setResetCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => {
    setLastResetValue(count);
    setCount(0);
    setResetCount(resetCount + 1);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Счётчик: {count}</h1>
      <div>
        <button onClick={increment}>+1</button>
        <button onClick={decrement}>-1</button>
        <button onClick={reset}>Сброс</button>
      </div>
      {lastResetValue !== null && (
        <div>
          <p>Последний сброс: {lastResetValue}</p>
          <p>Всего сбросов: {resetCount}</p>
        </div>
      )}
    </div>
  );
}

export default Counter;
import { createRoot } from 'react-dom/client';
import { useState, useEffect } from 'react';

function Hello() {
  return (
    <h1>Hello World</h1>
  );
}

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Count changed:', count);
  }, [count]);

  return (
    <div>
      <h1>Count: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <div>
    <Hello />
    <Counter />
  </div>
);

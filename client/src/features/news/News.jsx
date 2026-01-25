import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTicker } from './newsSlice';
import styles from './News.module.css';

const News = () => {
  const [input, setInput] = useState('');
  const tickers = useSelector((state) => state.news.tickers);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (input.trim() === '') return;
    dispatch(addTicker(input.toUpperCase())); // convert to uppercase
    setInput(''); // clear input
  };

  return (
    <div className={styles.container}>
      <h2>News Feature</h2>

      <div className={styles.inputContainer}>
        <input
          type="text"
          value={input}
          placeholder="Enter ticker"
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul className={styles.tickerList}>
        {tickers.map((ticker, index) => (
          <li key={index}>{ticker}</li>
        ))}
      </ul>
    </div>
  );
};

export default News;

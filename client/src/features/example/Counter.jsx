import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset } from './exampleSlice';
import styles from './Counter.module.css'; // CSS modules

const Counter = () => {
  const count = useSelector((state) => state.example.value);
  const dispatch = useDispatch();

  return (
    <div className={styles.container}>
      <p className={styles.count}>{count}</p>
      <div className={styles.buttons}>
        <button onClick={() => dispatch(increment())}>+</button>
        <button onClick={() => dispatch(decrement())}>-</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
      </div>
    </div>
  );
};

export default Counter;
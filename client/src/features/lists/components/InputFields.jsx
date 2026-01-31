import { useState } from 'react';
import styles from './InputFields.module.css';

const InputFields = ({ onAdd, searchQuery, setSearchQuery }) => {
  const [name, setName] = useState('');

  const handleAdd = () => {
    if (!name.trim()) return;
    onAdd(name.trim());
    setName('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleAdd();
  };

  return (
    <div className={styles.inputFieldsContainer}>
      {/* Add List */}
      <div className={styles.addList}>
        <input
          type="text"
          placeholder="New list name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyPress={handleKeyPress}
          className={styles.input}
        />
        <button onClick={handleAdd} className={styles.button}>
          Add
        </button>
      </div>

      {/* Search */}
      <div className={styles.search}>
        <input
          type="text"
          placeholder="Search lists by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.input}
        />
      </div>
    </div>
  );
};

export default InputFields;

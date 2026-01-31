import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectList } from '../listsSlice';
import styles from './FindList.module.css';

const FindList = () => {
  const dispatch = useDispatch();
  const lists = useSelector((state) => state.lists.lists);
  const [query, setQuery] = useState('');

  // Filter lists by name (case-insensitive)
  const filteredLists = lists.filter((list) =>
    list.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (id) => {
    dispatch(selectList(id));
    setQuery(''); // optionally clear search after selection
  };

  return (
    <div className={styles.findListContainer}>
      <input
        type="text"
        placeholder="Search lists by name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className={styles.searchInput}
      />

      {query && (
        <ul className={styles.resultsList}>
          {filteredLists.length > 0 ? (
            filteredLists.map((list) => (
              <li
                key={list.id}
                className={styles.resultItem}
                onClick={() => handleSelect(list.id)}
              >
                {list.name}
              </li>
            ))
          ) : (
            <li className={styles.noResults}>No lists found</li>
          )}
        </ul>
      )}
    </div>
  );
};

export default FindList;

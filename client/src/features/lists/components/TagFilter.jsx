import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectList } from '../listsSlice';
import styles from './TagFilter.module.css';

const TagFilter = () => {
  const dispatch = useDispatch();
  const lists = useSelector((state) => state.lists.lists);

  // Gather all available tag keys and values dynamically
  const allTags = lists.reduce((acc, list) => {
    Object.entries(list.tags || {}).forEach(([key, value]) => {
      if (!acc[key]) acc[key] = new Set();
      acc[key].add(value);
    });
    return acc;
  }, {});

  // Convert sets to arrays for easier rendering
  const tagOptions = Object.fromEntries(
    Object.entries(allTags).map(([key, values]) => [key, Array.from(values)])
  );

  const [selectedTags, setSelectedTags] = useState({});

  const toggleTag = (key, value) => {
    setSelectedTags((prev) => {
      const currentValues = prev[key] || [];
      if (currentValues.includes(value)) {
        // remove value
        const updated = currentValues.filter((v) => v !== value);
        if (updated.length === 0) {
          const copy = { ...prev };
          delete copy[key];
          return copy;
        }
        return { ...prev, [key]: updated };
      } else {
        // add value
        return { ...prev, [key]: [...currentValues, value] };
      }
    });
  };

  // Filter lists based on selected tags
  const filteredLists = lists.filter((list) => {
    return Object.entries(selectedTags).every(([key, values]) => 
      values.includes(list.tags?.[key])
    );
  });

  const handleSelect = (id) => {
    dispatch(selectList(id));
  };

  return (
    <div className={styles.tagFilterContainer}>
      <h3>Filter by tags</h3>

      <div className={styles.tagsContainer}>
        {Object.entries(tagOptions).map(([key, values]) => (
          <div key={key} className={styles.tagGroup}>
            <span className={styles.tagKey}>{key}:</span>
            {values.map((value) => (
              <button
                key={value}
                className={`${styles.tagButton} ${
                  selectedTags[key]?.includes(value) ? styles.active : ''
                }`}
                onClick={() => toggleTag(key, value)}
              >
                {value}
              </button>
            ))}
          </div>
        ))}
      </div>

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
          <li className={styles.noResults}>No lists match selected tags</li>
        )}
      </ul>
    </div>
  );
};

export default TagFilter;

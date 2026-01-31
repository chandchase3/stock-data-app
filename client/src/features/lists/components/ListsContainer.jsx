import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectList } from '../listsSlice';
import ListsDisplay from './ListsDisplay';
import styles from './ListsContainer.module.css';

const ListsContainer = () => {
  const dispatch = useDispatch();
  const lists = useSelector((state) => state.lists.lists);
  const selectedListId = useSelector((state) => state.lists.selectedListId);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState({}); // { colorFlag: ['blue'], assetType: ['crypto'] }

  // --- Tag toggle helper ---
  const toggleTag = (key, value) => {
    setSelectedTags((prev) => {
      const currentValues = prev[key] || [];
      if (currentValues.includes(value)) {
        const updated = currentValues.filter((v) => v !== value);
        if (updated.length === 0) {
          const copy = { ...prev };
          delete copy[key];
          return copy;
        }
        return { ...prev, [key]: updated };
      } else {
        return { ...prev, [key]: [...currentValues, value] };
      }
    });
  };

  // --- Filter lists ---
  const filteredLists = lists.filter((list) => {
    // Filter by search
    const matchesSearch =
      list.name.toLowerCase().includes(searchQuery.toLowerCase());

    // Filter by selected tags
    const matchesTags = Object.entries(selectedTags).every(
      ([key, values]) => values.includes(list.tags?.[key])
    );

    return matchesSearch && matchesTags;
  });

  // --- Gather all tags dynamically ---
  const allTags = lists.reduce((acc, list) => {
    Object.entries(list.tags || {}).forEach(([key, value]) => {
      if (!acc[key]) acc[key] = new Set();
      acc[key].add(value);
    });
    return acc;
  }, {});

  const tagOptions = Object.fromEntries(
    Object.entries(allTags).map(([key, values]) => [key, Array.from(values)])
  );

  return (
    <div className={styles.container}>
      {/* Search Input */}
      <input
        type="text"
        placeholder="Search lists by name..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className={styles.searchInput}
      />

      {/* Tag Filters */}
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

      {/* Display filtered lists */}
      <ListsDisplay
        lists={filteredLists}
        selectedListId={selectedListId}
        onSelect={(id) => dispatch(selectList(id))}
      />
    </div>
  );
};

export default ListsContainer;

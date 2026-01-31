import ListItem from './ListItem';
import styles from './ListsDisplay.module.css';

const ListsDisplay = ({ lists, selectedListId, onSelect }) => {
  if (!lists.length) {
    return <p className={styles.noLists}>No lists yet</p>;
  }

  // Find the selected list
  const selectedList = lists.find(list => list.id === selectedListId);

  return (
    <div className={styles.container}>
      {lists.map(list => (
        <div
          key={list.id}
          className={styles.listWrapper}
          onClick={() => onSelect(list.id)}
        >
          <ListItem
            list={list}
            isSelected={list.id === selectedListId}
          />
          {/* Show tickers immediately after list name */}
          {list.items && list.items.length > 0 && (
            <span className={styles.tickers}>
              {' '}{list.items.join(', ')}
            </span>
          )}
        </div>
      ))}

      {selectedList && selectedList.items && selectedList.items.length > 0 && (
        <div className={styles.selectedItems}>
          <h3 className={styles.itemsHeader}>Items in "{selectedList.name}"</h3>
          <ul className={styles.itemsList}>
            {selectedList.items.map((item, index) => (
              <li key={index} className={styles.item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ListsDisplay;

const ListItem = ({ list, isSelected, onClick }) => {
  return (
    <div
      onClick={onClick}
      style={{
        padding: '8px',
        cursor: 'pointer',
        fontWeight: isSelected ? 'bold' : 'normal'
      }}
    >
      {list.name}
    </div>
  );
};

export default ListItem;

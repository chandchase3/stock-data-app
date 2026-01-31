import { useDispatch } from 'react-redux';

import ListsNav from './components/ListsNav';
import AddList from './components/AddList';
import ListsContainer from './components/ListsContainer'; // <-- new container

import { addList } from './listsSlice';

const ListsView = () => {
  const dispatch = useDispatch();

  const handleAddList = (name) => {
    dispatch(addList({ id: Date.now(), name }));
  };

  return (
    <div>
      <ListsNav />
      <AddList onAdd={handleAddList} />
      {/* Replace FindList + ListsDisplay with ListsContainer */}
      <ListsContainer />
    </div>
  );
};

export default ListsView;

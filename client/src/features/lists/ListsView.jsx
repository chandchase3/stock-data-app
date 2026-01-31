import ListsNav from './components/ListsNav';
import ListsContainer from './components/ListsContainer'; // contains InputFields (Add + Search)

const ListsView = () => {
  return (
    <div>
      <ListsNav />
      {/* Combined Add + Search + Tag filters + ListsDisplay */}
      <ListsContainer />
    </div>
  );
};

export default ListsView;

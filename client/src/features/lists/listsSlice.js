import { createSlice } from '@reduxjs/toolkit';
import { fakeLists } from './utils';

const initialState = {
  lists: fakeLists,
  selectedListId: fakeLists[0]?.id ?? null,
};

const listsSlice = createSlice({
  name: 'lists',
  initialState,
  reducers: {
    addList(state, action) {
      state.lists.push(action.payload);
    },
    removeList(state, action) {
      state.lists = state.lists.filter(
        (list) => list.id !== action.payload
      );
    },
    selectList(state, action) {
      state.selectedListId = action.payload;
    },
  },
});

export const { addList, removeList, selectList } = listsSlice.actions;
export default listsSlice.reducer;

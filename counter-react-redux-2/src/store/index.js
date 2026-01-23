import { configureStore} from "@reduxjs/toolkit";
import counterSlice from "./counter";
import privacySlice from "./privacy";


const counterStore = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    privacy : privacySlice.reducer
  },
});



export default counterStore;

/*
const INITIAL_VALUE = {
  counter: 0,
  privacyToggle: false,
};
*/

// const counterReducer = function (store = INITIAL_VALUE, action) {
//   let newStore = store;

//   if (action.type === "INCREMENT") {
//     newStore = { ...store, counter: store.counter + 1 };
//   } else if (action.type === "DECREMENT") {
//     newStore = { ...store, counter: store.counter - 1 };
//   } else if (action.type === "ADDITION") {
//     newStore = {
//       ...store,
//       counter: store.counter + action.payload.number,
//     };
//   } else if (action.type === "SUBSTRACTION") {
//     newStore = { ...store, counter: store.counter - action.payload.number };
//   } else if (action.type === "PRIVACY_TOGGLE") {
//     newStore = {
//       ...store,
//       privacyToggle: !store.privacyToggle,
//     };
//   }

//   return newStore;
// };

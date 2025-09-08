import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "./reducer";

const store = configureStore({
    reducer: postsReducer,
});

export default store;

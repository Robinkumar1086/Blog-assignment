import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from 'redux-saga'
import postReducer from "./posts/postSlice"
import rootSaga from "./posts/postSaga";

const sagaMiddleWare = createSagaMiddleware();

const store = configureStore({
    reducer:{
      posts : postReducer
    },
    middleware : (getDefault)=> getDefault().concat(sagaMiddleWare),
})

sagaMiddleWare.run(rootSaga);

export default store;
import {call , put , takeLatest} from 'redux-saga/effects'
import { fetchPosts , fetchPostsById } from '../../api/posts'
import { fetchPostsStart , fetchPostsSuccess , fetchPostsDetailSuccess } from './postSlice'


function* loadPosts(){
    try{
     const {data} = yield call(fetchPosts);
     yield put(fetchPostsSuccess(data.posts));
    }
    catch(err){
      console.error(err);
    }
}


function* loadPostsDetail(action){
    try{
     const data = yield call(fetchPostsById , action.payload);
     yield put(fetchPostsDetailSuccess(data.data));
    }
    catch(err){
      console.error(err);
    }
}

export default function* rootSaga(){
    yield takeLatest("posts/fetchPostsStart" , loadPosts);
    yield takeLatest("posts/fetchPostsDetailStart" , loadPostsDetail);
}
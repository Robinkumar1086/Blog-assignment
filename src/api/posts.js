import axios from "axios";

const API = "https://dummyjson.com/posts";

export const fetchPosts = () => axios.get(`${API}`);
export const fetchPostsById = (id)=> axios.get(`${API}/${id}`);
export const fetchCommenst = (id)=> axios.get(`${API}/${id}/comments`);

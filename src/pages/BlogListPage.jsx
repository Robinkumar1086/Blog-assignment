import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPostsStart } from '../redux/posts/postSlice';
import { Link } from 'react-router-dom';

const BlogListPage = () => {
    const dispatch = useDispatch();
    const {list , loading} = useSelector((state) => state.posts);

    useEffect(()=>{
        dispatch(fetchPostsStart())
    },[dispatch])

    

  return (
    <div className='px-4'>
      <h1 className='text-2xl font-bold w-[100%] p-4 bg-green-100 text-center mb-5'>Blogs</h1>
      {loading && <p className='flex justify-center items-center'>...loading</p>}
      <div className='grid grid-cols-1 md:grid-cols-4 gap-6'>
        {list?.map((post)=>(
            <div key={post.id} className='border rounded-lg shadow-md p-4 hover:shadow-lg transition'>
                <div className='thumbnail bg-gray-100 w-[100%] h-[150px]'>
                    <img src="#" alt=""/>
                </div>
               <Link to={`/blog/${post.id}`} className='font-bold cursor-pointer'>{post.title}</Link>
                <p className='line-clamp-4'>{post.body}</p>
            </div>
        ))}
      </div>
    </div>
  )
}

export default BlogListPage

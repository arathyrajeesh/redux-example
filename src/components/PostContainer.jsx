import React from 'react';
import {  deletePost } from '../redux/actions';
import { useDispatch, useSelector } from 'react-redux';

const PostContainer = () => {
    const posts = useSelector((state) => state.posts)
    const dispatch = useDispatch();

    
    const handleDeletePost = (postId) => {
        dispatch(deletePost(postId));
    };

return (
    <div>
    <h2>Posts</h2>
        <div className="box">
        {posts.map((post) => (
            <div key={post.id}>
            <div>{post.title}</div>
            <div>{post.content}</div>
            <button onClick={() => handleDeletePost(post.id)}>Delete</button>
            </div>
        ))}
        </div> 

        
    </div>
);
};

export default PostContainer;
import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Posts = () => {
    const [posts,setPosts]=useState([])
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/posts").then((res)=>{
            setPosts(res.data)
        }).catch((err)=>{
            console.log(err)
        })
    },[posts])
  return (
    <ul>
      {posts.map((comment)=>(
        <li>
            <p>{comment.id}</p>
            <p>{comment.title}</p>
            <p>{comment.body}</p>
        </li>
      ))}
    </ul>
  )
}

export default Posts

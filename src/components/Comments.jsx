import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Comments = () => {
    const [comments,setComments]=useState([])
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/comments").then((res)=>{
            setComments(res.data)
        }).catch((err)=>{
            console.log(err)
        })
    },[comments])
  return (
    <ul>
      {comments.map((comment)=>(
        <li>
            <p>{comment.id}</p>
            <p>{comment.name}</p>
            <p>{comment.email}</p>
        </li>
      ))}
    </ul>
  )
}

export default Comments

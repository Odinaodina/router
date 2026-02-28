import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const Users = () => {
  const {id}=useParams()

    const [users,setUsers]=useState([])
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/users").then((res)=>{
            setUsers(res.data)
        }).catch((err)=>{
            console.log(err)
        })
    },[users])
  return (
    <ul>
        {users.map((user)=>(
            <Link to={`/users/${user.id}`} >
            <li className="mana" >
                <p>{user.id}</p>
                <strong>{user.name}</strong>
                <p>{user.username}</p>
                <p>{user.email}</p>
            </li>
            </Link>
        ))}
    </ul>
  )
};

export default Users;

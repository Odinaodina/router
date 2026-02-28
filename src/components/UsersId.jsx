import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const UsersId = () => {
  const { id } = useParams();
  const [userid, setUserid] = useState([]);
  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => setUserid(res.data))
      .catch((err) => console.log(err.message));
  }, [userid]);
  return (
    <div>
      {userid.id}
      {userid.name}
    </div>
  );
};

export default UsersId;

import React, { useState } from 'react';
import api from '../services/api';
import { getToken } from '../services/auth';

const BuildDetail = ({ build }) => {
  const [likes, setLikes] = useState(build.likes);

  const handleLike = async () => {
    const token = getToken();
    if (!token) return alert('Login first');
    const res = await api.post(`/votes/${build._id}`, {}, {
      headers: { Authorization: token }
    });
    setLikes(res.data.likes);
  }

  return (
    <div style={{border: '1px solid gray', padding: '10px', margin: '10px 0'}}>
      <h3>{build.character} - {build.weapon} - {build.tome}</h3>
      <p>{build.description}</p>
      <button onClick={handleLike}>Like ({likes})</button>
    </div>
  )
}

export default BuildDetail;

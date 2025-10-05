import React, { useEffect, useState } from 'react';
import BuildPlanner from '../components/BuildPlanner';
import BuildList from '../components/BuildList';
import api from '../services/api';

const Home = () => {
  const [builds, setBuilds] = useState([]);

  useEffect(() => {
    const fetchBuilds = async () => {
      const res = await api.get('/builds');
      setBuilds(res.data);
    };
    fetchBuilds();
  }, []);

  return (
    <div>
      <h1>Megabonk Build Planner</h1>
      <BuildPlanner />
      <BuildList builds={builds} />
    </div>
  )
}

export default Home;

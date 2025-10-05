import React, { useState } from 'react';
import api from '../services/api';
import { getToken } from '../services/auth';

const BuildPlanner = () => {
  const [character, setCharacter] = useState('');
  const [weapon, setWeapon] = useState('');
  const [tome, setTome] = useState('');
  const [description, setDescription] = useState('');

  const handleSave = async () => {
    const token = getToken();
    if (!token) return alert('Please login first');
    await api.post('/builds', { character, weapon, tome, description }, {
      headers: { Authorization: token }
    });
    alert('Build saved!');
    setCharacter(''); setWeapon(''); setTome(''); setDescription('');
  }

  return (
    <div>
      <h2>Create your Build</h2>
      <input placeholder="Character" value={character} onChange={e => setCharacter(e.target.value)} />
      <input placeholder="Weapon" value={weapon} onChange={e => setWeapon(e.target.value)} />
      <input placeholder="Tome" value={tome} onChange={e => setTome(e.target.value)} />
      <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <button onClick={handleSave}>Save Build</button>
    </div>
  )
}

export default BuildPlanner;

import React from 'react';
import BuildDetail from './BuildDetail';

const BuildList = ({ builds }) => {
  return (
    <div>
      <h2>All Builds</h2>
      {builds.map(build => (
        <BuildDetail key={build._id} build={build} />
      ))}
    </div>
  )
}

export default BuildList;

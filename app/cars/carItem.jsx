import React from 'react'

const carItem = ({ name, Icon }) => {
  return (
    <div className="flex items-center gap-2 p-4  cursor-pointer 
    hover:shadow-lg transition-shadow
    text-[8px] font-semibold ">
      <img src={Icon} alt={name} className="w-4 h-4" />
      <h2 className="text-[10px] font-medium text-gray-700">{name}</h2>
    </div>
  );
};


export default carItem 
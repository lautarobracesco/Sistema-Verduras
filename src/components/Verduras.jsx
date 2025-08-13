import React from 'react'
import VerdurasCard from './VerdurasCard';


export default function Verduras({verduras, fncAgregar}) {
  return (
    <div className="row">
        {verduras?.map((producto,index)=>(
            <VerdurasCard key={index} producto={producto} fncAgregar={fncAgregar} />
        ))}
    </div>
  );
}

import React from 'react'
import { Trash } from 'lucide-react'


export default function ListaCompra({lista,fncEliminar }) {

  
  return (
    
      <table className='table mt-3'>
        <thead>
          <tr>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>

          {/* aca mapeamos */}
          {lista.map((producto,index) => (
          <tr key={index}>
            <td className='col-7'>{producto.descripcion}</td>
            <td className='col-7'>{producto.cantidad} </td>

             {/* boton borrar!! */}
             <td>
             <button className='btn btn-sm btn-success' onClick={()=> fncEliminar(producto.id)}> 
            <Trash size={16} /> 
            </button>
            </td>
            </tr>))}


           
        </tbody>
        </table>
  )
    }
  
  
  


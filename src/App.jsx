import { useState } from 'react'
import './App.css'
import data from "./data/verduras.json";
import Verduras from './components/Verduras';
import { Icon, ListCheck, Trash } from 'lucide-react';
import { ToastContainer } from 'react-toastify';
import ListaCompra from './components/ListaCompra'; 

function App() {
  
  const [lista, setLista] = useState([])

  function fncAgregar(productoAgregado){
    console.log("ESTUVE AQUI");
    console.log(`el q lee es de boca ${productoAgregado}`)

      if (lista.find((c)=> c.id === productoAgregado.id)){
        setLista(
          lista.map((l)=>
          l.id===productoAgregado.id
          ?{
            ...l,
            descripcion:productoAgregado.descripcion =l.descripcion,
            cantidad: l.cantidad+productoAgregado.cantidad,
          }
          :{...l}
          )
        );
      } else{
        setLista([...lista,productoAgregado]);
      }

  }


  function fncEliminar(id){
    const confirmar = window.confirm("posta queres ELIMINARLO MAN??");
    if (confirmar) {
      console.log("ELIMINADO CON ÉXITO");
      setLista(lista.filter((producto) => producto.id !== id));
    } else {
      console.log("ELIMINACIÓN CANCELADA");
    }
  }

  function ListaProductos({lista, eliminarProducto}){}

  return (
  <>
  <div className='container-fluid'>
    <header className='p-3 bg-success'>
      <span className='display-6'>
        Verduleria<ListCheck size={36}/>
      </span>
      </header>
      <ListaCompra 
        lista={lista}
        fncEliminar={fncEliminar}
        />    
    
  </div>

  <Verduras verduras={data}
  fncAgregar={fncAgregar}/>

  </>

  );
};

export default App;

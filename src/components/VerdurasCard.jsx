import { useState } from "react";
import {toastMensaje} from "../libreria/toast";



export default function VerdurasCard({producto, fncAgregar}) {

    const [productoCantidad, setProductoCantidad] = useState(producto);
    const [cantidad, setCantidad] = useState(0);
    const [cssBg, setCssBg] = useState("bg-verdura");
    

    function fncSumar(){ 
        setCantidad(cantidad+1);
    }

    function fncRestar(){ 
        if (cantidad>0){
        setCantidad(cantidad-1);
         return;
        };
    }

    function fncEnviar(){

        if(cantidad===0){
            console.log("ESTOY ACA")
           toastMensaje("AGREGA LA CANTIDAD ","error");
            return;
        }

        setProductoCantidad({...productoCantidad, cantidad:cantidad});
        fncAgregar({...productoCantidad, cantidad:cantidad});
        setCantidad(0);


        setCssBg("bg-verdura-resaltado");
        setTimeout(()=> {
            setCssBg("bg-verdura");
        },300)
    }
   
   

  return (
    <div className="col-12 col-md-3 mt-1">
        <div className={`card mt-1 ${cssBg}`}>
            <div className="card-header">
                <h6>
                    {producto.descripcion} &nbsp;
                    <small>{cantidad}</small>
                </h6>
            </div>
            <div className="card-body">
                <div className="row">
                    <div className="col">

                        <section className="d-flex gap-1 ">
                        <button onClick={fncRestar} className='btn btn-primary btn-sm float-left ml-3'> - </button>   
                        <button  onClick={fncSumar} className='btn btn-primary btn-sm float-left ml-3'> + </button>
                        </section>

                        <button  onClick={fncEnviar} className='btn btn-primary btn-sm float-end'> Agregar </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}

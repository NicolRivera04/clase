//
import React, { useState, useEffect } from 'react';
function Aves() {
    
    const [aves, setAves] = useState([]);
useEffect(() => {
    getAves();

});
async function getAves() {
    await fetch("http://localhost:3000/aves"),{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    }.then(response => response.json())
     .then(data => setAves(data));
    }

}
    return (
        <div> 
            <h1>listar Aves</h1>
            <table>
                <thead>
                    <tr> 
                        <th>Id</th>
                        <th>Nombre</th>
                        <th>Especie</th>
                        <th>Estado</th>
                    </tr>       
                </thead>
                <tbody>
                    {aves.map((a) => (
                        <tr>
                            <td>{a.id}</td>
                            <td>{a.nombre}</td>
                            <td>{a.especie}</td>    
                            <td>{a.estado}</td>
                        </tr>
                    ))}
                </tbody>  
            </table>          
        </div>

    )
    
  

export default Aves;
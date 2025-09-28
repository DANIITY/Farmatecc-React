import React from 'react';
import { useNavigate } from 'react-router-dom'; // Importa useNavigate

function Editsucessful() {
  const navigate = useNavigate(); // Usa useNavigate para redirigir

  const handleGoHome = () => {
    navigate('/home'); // Redirige a la ruta /home
  };

  return (
    <div>
      <h1>Edición Exitosa</h1>
      <p>Se editó tu mensaje de manera correcta.</p>
      <button 
        onClick={handleGoHome} 
        style={{ backgroundColor: 'red', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}
      >
        Ir a Inicio
      </button>
    </div>
  );
}

export default Editsucessful; // Asegúrate de que esto sea una exportación por defecto

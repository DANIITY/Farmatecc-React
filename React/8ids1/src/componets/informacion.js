import React from 'react';
import { useNavigate } from 'react-router-dom';

function InformacionAdicional() {
    const navigate = useNavigate();

    return (
      <div style={{ 
        backgroundColor: 'rgba(54, 56, 74, 0.8)', // Fondo con color rgba para el contenedor
        padding: '20px',
        maxWidth: '800px',
        margin: 'auto',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        overflowY: 'auto',
        height: '100vh' // Para permitir el scroll completo de la página
      }}>
        <h1 style={{ color: 'white' }}>Información Adicional</h1>
  
        <section>
          <h2 style={{ color: 'white' }}>Objetivo del Proyecto</h2>
          <p style={{ color: 'white' }}>
            El proyecto Farmatecc tiene como objetivo servir como un gestor de citas sencillo y adaptable para todo público. Aunque se trata de un proyecto universitario, creemos que puede tener un impacto significativo en el futuro. La aplicación está diseñada para facilitar la gestión de citas médicas, permitiendo a los usuarios coordinar y gestionar sus citas de manera eficiente y sin complicaciones.
          </p>
        </section>
  
        <section>
          <h2 style={{ color: 'white' }}>Expectativas y Limitaciones</h2>
          <p style={{ color: 'white' }}>
            Este proyecto universitario tiene un potencial de crecimiento y podría convertirse en una herramienta valiosa en el sector de la salud. Sin embargo, es importante tener en cuenta que actualmente está en una fase de desarrollo inicial y puede presentar limitaciones en cuanto a funcionalidad y alcance. Nos esforzamos por mejorar y expandir sus capacidades con el tiempo, pero reconocemos que puede no cubrir todas las necesidades de un sistema de gestión de citas médicas profesional en su estado actual.
          </p>
        </section>
  
        <section>
          <h2 style={{ color: 'white' }}>Impacto Potencial</h2>
          <p style={{ color: 'white' }}>
            Con el desarrollo continuo y la integración de nuevas funciones, Farmatecc podría convertirse en una solución robusta para la gestión de citas médicas. La simplicidad y adaptabilidad del sistema lo hacen accesible para una amplia variedad de usuarios, desde pequeñas clínicas hasta grandes hospitales. Nuestro objetivo es seguir innovando y mejorando la aplicación para maximizar su utilidad e impacto en la comunidad.
          </p>
        </section>
  
        <button 
          onClick={() => navigate('/privacidad')} 
          style={{
            display: 'block',
            margin: '20px auto',
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          Regresar a los Términos y Condiciones
        </button>
        
      </div>
    );
  }

export default InformacionAdicional;

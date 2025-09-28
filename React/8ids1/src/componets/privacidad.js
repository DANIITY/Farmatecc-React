import React from 'react';
import { useNavigate } from 'react-router-dom';

const Privacidad = () => {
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
      <h1 style={{ color: 'white' }}>Términos y Condiciones de Uso</h1>

      <section>
        <h2 style={{ color: 'white' }}>1. Introducción</h2>
        <p style={{ color: 'white' }}>
          Bienvenido a Farmatecc. Al acceder y usar nuestra aplicación, aceptas estar sujeto a los siguientes términos y condiciones. Por favor, léelos detenidamente. Si no estás de acuerdo con estos términos, no utilices nuestra aplicación.
        </p>
      </section>

      <section>
        <h2 style={{ color: 'white' }}>2. Uso de la Aplicación</h2>
        <p style={{ color: 'white' }}>
          La aplicación Farmatecc proporciona servicios relacionados con la gestión de citas médicas. Solo puedes usar nuestra aplicación para fines legales y de acuerdo con estos términos. Nos reservamos el derecho de modificar o descontinuar cualquier parte de la aplicación en cualquier momento.
        </p>
      </section>

      <section>
        <h2 style={{ color: 'white' }}>3. Privacidad y Protección de Datos</h2>
        <p style={{ color: 'white' }}>
          Respetamos tu privacidad y estamos comprometidos a proteger tu información personal. Por favor, revisa nuestra <a href="/Politicas" style={{ color: '#007bff' }}>Política de Privacidad</a> para obtener detalles sobre cómo recopilamos, usamos y protegemos tus datos.
        </p>
      </section>

      <section>
        <h2 style={{ color: 'white' }}>4. Derechos de Propiedad Intelectual</h2>
        <p style={{ color: 'white' }}>
          Todos los derechos de propiedad intelectual relacionados con la aplicación y su contenido son propiedad de Farmatecc o de nuestros licenciantes. No puedes usar, reproducir, modificar ni distribuir nuestro contenido sin nuestro permiso expreso.
        </p>
      </section>

      <section>
        <h2 style={{ color: 'white' }}>5. Responsabilidad</h2>
        <p style={{ color: 'white' }}>
          Farmatecc no será responsable por ningún daño o pérdida que resulte del uso o incapacidad de usar la aplicación. No garantizamos que la aplicación esté libre de errores o interrupciones.
        </p>
      </section>

      <section>
        <h2 style={{ color: 'white' }}>6. Modificaciones de los Términos</h2>
        <p style={{ color: 'white' }}>
          Nos reservamos el derecho de modificar estos términos en cualquier momento. Te notificaremos sobre cualquier cambio mediante la publicación de los términos modificados en nuestra aplicación. Tu uso continuo de la aplicación después de los cambios constituye tu aceptación de los nuevos términos.
        </p>
      </section>

      <section>
        <h2 style={{ color: 'white' }}>7. Ley Aplicable</h2>
        <p style={{ color: 'white' }}>
          Estos términos se rigen por las leyes de México. Cualquier disputa que surja en relación con estos términos será resuelta en los tribunales competentes de México.
        </p>
      </section>

   

      <section>
        <h2 style={{ color: 'white' }}>Otras Páginas con Contenido Estático</h2>
        <p style={{ color: 'white' }}>
          Puedes acceder a otras páginas con contenido estático en nuestra aplicación, que proporcionan <a href="/Informacion" style={{ color: '#007bff' }}>Información adicional</a>  sobre nuestro gestor de citas. Asegúrate de revisarlas para estar completamente informado.
        </p>
      </section>

      <button 
        onClick={() => navigate('/login')} 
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
        Regresar al Login
      </button>
      
    </div>
  );
};

export default Privacidad;

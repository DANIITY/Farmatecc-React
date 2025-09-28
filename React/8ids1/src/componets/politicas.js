import React from 'react';
import { useNavigate } from 'react-router-dom';

function Politicas() {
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
        <h1 style={{ color: 'white' }}>Política de Privacidad</h1>
  
        <section>
          <h2 style={{ color: 'white' }}>1. Información General</h2>
          <p style={{ color: 'white' }}>
            En Farmatecc, valoramos tu privacidad y estamos comprometidos a proteger la información personal que compartes con nosotros. Esta Política de Privacidad explica cómo recopilamos, usamos, compartimos y protegemos tus datos personales de acuerdo con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) y su reglamento.
          </p>
        </section>
  
        <section>
          <h2 style={{ color: 'white' }}>2. Datos Personales que Recopilamos</h2>
          <p style={{ color: 'white' }}>
            Recopilamos y procesamos los siguientes datos personales:
            <ul>
              <li><strong>Información de Contacto:</strong> Nombre, dirección de correo electrónico, número de teléfono.</li>
              <li><strong>Información de Salud:</strong> Datos relacionados con tus citas médicas, historial clínico.</li>
              <li><strong>Datos de Navegación:</strong> Información sobre tu uso de nuestra aplicación.</li>
            </ul>
          </p>
        </section>
  
        <section>
          <h2 style={{ color: 'white' }}>3. Finalidades del Tratamiento de Datos</h2>
          <p style={{ color: 'white' }}>
            Tus datos personales se utilizarán para:
            <ul>
              <li><strong>Proporcionar Servicios:</strong> Gestionar y coordinar tus citas médicas y otros servicios relacionados.</li>
              <li><strong>Mejorar Nuestros Servicios:</strong> Analizar el uso de la aplicación para mejorar la calidad y funcionalidad.</li>
              <li><strong>Comunicaciones:</strong> Enviarte notificaciones y actualizaciones relacionadas con la aplicación y nuestros servicios.</li>
            </ul>
          </p>
        </section>
  
        <section>
          <h2 style={{ color: 'white' }}>4. Compartición de Datos</h2>
          <p style={{ color: 'white' }}>
            Podemos compartir tus datos personales con:
            <ul>
              <li><strong>Proveedores de Servicios:</strong> Empresas que nos ayudan a gestionar y operar nuestros servicios, bajo estrictos acuerdos de confidencialidad.</li>
              <li><strong>Autoridades:</strong> Cuando sea necesario para cumplir con requisitos legales o regulatorios.</li>
            </ul>
          </p>
        </section>
  
        <section>
          <h2 style={{ color: 'white' }}>5. Seguridad de los Datos</h2>
          <p style={{ color: 'white' }}>
            Implementamos medidas de seguridad adecuadas para proteger tus datos personales contra accesos no autorizados, alteraciones, divulgación o destrucción. Sin embargo, ningún sistema de seguridad es infalible y no podemos garantizar la seguridad absoluta.
          </p>
        </section>
  
        <section>
          <h2 style={{ color: 'white' }}>6. Derechos de los Titulares de Datos</h2>
          <p style={{ color: 'white' }}>
            Tienes derecho a:
            <ul>
              <li><strong>Acceder:</strong> a tus datos personales que tenemos en nuestra posesión.</li>
              <li><strong>Rectificar:</strong> datos incorrectos o incompletos.</li>
              <li><strong>Cancelar:</strong> o <strong>oponerte:</strong> al tratamiento de tus datos personales en ciertas circunstancias.</li>
              <li><strong>Revocar:</strong> tu consentimiento para el tratamiento de tus datos.</li>
            </ul>
      
          </p>
        </section>
  
        <section>
          <h2 style={{ color: 'white' }}>7. Cambios a la Política de Privacidad</h2>
          <p style={{ color: 'white' }}>
            Podemos actualizar esta Política de Privacidad en cualquier momento. Cualquier cambio será publicado en esta página y, si es relevante, te notificaremos a través de la aplicación o por correo electrónico.
          </p>
        </section>
  
        <section>
          <h2 style={{ color: 'white' }}>8. Contacto</h2>
          <p style={{ color: 'white' }}>
            Si tienes preguntas o preocupaciones sobre esta Política de Privacidad, o si deseas ejercer tus derechos en relación con tus datos personales, contáctanos en:
            <ul>
              <li><strong>Correo Electrónico:</strong> Farmatecc@gmail.com</li>
              <li><strong>Dirección:</strong> Carretera Federal México - Pachuca Km 37.5, 55749 Estado de México, State of Mexico · 64 km</li>
            </ul>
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
          Regresar a los Terminos y Condiciones
        </button>
        
      </div>
    );
  }

export default Politicas;

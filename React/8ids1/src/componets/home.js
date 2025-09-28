import axios from 'axios';
import './home.css';
import { useLocation, useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { Container } from 'react-bootstrap';
import { mostrarAnimacionCarga, ocultarAnimacionCarga } from './animacion';
import { disableBackButton } from './disableBackButton'; // Import the function

function Home() {
  const [username, setUsername] = useState('');
  const [userData, setUserData] = useState({});
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');

    if (token) {
      localStorage.setItem('token', token);
      window.history.replaceState({}, document.title, window.location.pathname); // Clear the token from the URL
    } else {
      const storedToken = localStorage.getItem('token');
      if (!storedToken) {
        navigate('/login');
        return;
      }
    }

    const fetchUserData = async () => {
      mostrarAnimacionCarga();
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/user', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });

        const user = response.data;
        setUsername(user.name);
        setUserData(user); // Save all user data
      } catch (error) {
        console.error('Error fetching user data:', error);
        navigate('/login');
      } finally {
        ocultarAnimacionCarga();
      }
    };

    fetchUserData();
  }, [navigate, location]);

  useEffect(() => {
    const cleanup = disableBackButton(navigate); // Use the function

    return () => {
      cleanup(); // Clean up the event when the component unmounts
    };
  }, [navigate]);

  const handleGenerateAppointment = () => {
    navigate('/cita');
  };

  const handleConsultAppointments = () => {
    navigate('/citas');
  };

  const handleMedicamentosAppointments = () => {
    navigate('/medicamentos');
  };

  const handleEditProfile = () => {
    navigate('/profile', { state: { user: userData } });
  };

  const handleLogout = async () => {
    mostrarAnimacionCarga();
    try {
      await axios.post('http://127.0.0.1:8000/api/logout', {}, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
    } catch (error) {
      console.error('Error logging out:', error);
    } finally {
      ocultarAnimacionCarga();
    }

    localStorage.removeItem('username');
    localStorage.removeItem('token');

    navigate('/login');
  };

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const handleCloseModal = () => {
    setShowLogoutModal(false);
  };

  const handleConfirmLogout = () => {
    setShowLogoutModal(false);
    handleLogout();
  };

  return (
    <div className="home-page">
      <div className="button-container">
        <button className="logout-button" onClick={handleLogoutClick}>
          Cerrar sesión
        </button>
        <button className="edit-button" onClick={handleEditProfile}>
          Editar perfil
        </button>
      </div>
      <div className="header-container">
        <h1>Bienvenido(a) {username}</h1>
        <h3 style={{ color: '#F5F0EE' }}>Lo invitamos a realizar una cita o consultar su estado de cita</h3>
      </div>
      <div className="home-container">
        <Container className="mt-4 image-gallery">
          <div className="gallery-item" onClick={handleGenerateAppointment}>
            <img 
              src="/images/home.jpg" 
              alt="Generar nueva cita" 
              className="gallery-image"
            />
            <div className="gallery-text">
              <p>Generar nueva cita</p>
            </div>
          </div>
          <div className="gallery-item" onClick={handleConsultAppointments}>
            <img 
              src="/images/cita.jpg" 
              alt="Consultar mis citas" 
              className="gallery-image"
            />
            <div className="gallery-text">
              <p>Consultar mis citas</p>
            </div>
          </div>
          <div className="gallery-item" onClick={handleMedicamentosAppointments}>
            <img 
              src="/images/consulta.jpg" 
              alt="Consultar mis medicamentos" 
              className="gallery-image"
            />
            <div className="gallery-text">
              <p>Consultar mis medicamentos</p>
            </div>
          </div>
        </Container>
      </div>

      <div className={`modal ${showLogoutModal ? 'show' : ''}`} onClick={handleCloseModal}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2 style={{ color: 'black' }}>Confirmar cierre de sesión</h2>
          </div>
          <div className="modal-body">
            <p style={{ color: 'black' }}>¿Está seguro de que desea cerrar sesión?</p>
          </div>
          <div className="modal-footer">
            <button 
              onClick={handleCloseModal}
              className="btn"
              style={{ backgroundColor: '#007bff' }}
            >
              No
            </button>
            <button 
              onClick={handleConfirmLogout}
              className="btn"
              style={{ backgroundColor: '#007bff' }}
            >
              Sí
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
window.location.hash="no-back-button";
window.location.hash="Again-No-back-button";//esta linea es necesaria para chrome
window.onhashchange=function(){window.location.hash="no-back-button";}
export default Home;

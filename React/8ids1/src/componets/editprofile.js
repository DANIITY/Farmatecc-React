import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import './registros.css';
import { mostrarAnimacionCarga, ocultarAnimacionCarga } from './animacion';

function EditProfile() {
  const [nombre, setNombre] = useState('');
  const [ApPat, setApPat] = useState('');
  const [ApMat, setApMat] = useState('');
  const [tele, setTele] = useState('');
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [id, setID] = useState('');
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const user = location.state?.user;
    if (user) {
      setEmail(user.email);
      mostrarAnimacionCarga();
      axios.get(`http://127.0.0.1:8000/api/paciente/usuario/${user.id}`)
        .then(response => {
          const paciente = response.data;
          setID(paciente.id);
          setNombre(paciente.nombre);
          setApPat(paciente.ApPat);
          setApMat(paciente.ApMat);
          setTele(paciente.tele);
        })
        .catch(error => console.error('Error fetching paciente:', error))
        .finally(() => ocultarAnimacionCarga());
    } else if (id) {
      mostrarAnimacionCarga();
      axios.get(`http://127.0.0.1:8000/api/paciente/${id}`)
        .then(response => {
          const paciente = response.data;
          setID(paciente.id);
          setNombre(paciente.nombre);
          setApPat(paciente.ApPat);
          setApMat(paciente.ApMat);
          setTele(paciente.tele);
          setEmail(paciente.user.email);
        })
        .catch(error => console.error('Error fetching paciente:', error))
        .finally(() => ocultarAnimacionCarga());
    }
  }, [id, location.state]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const validateCurrentPassword = async () => {
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/paciente/validarContrasena', {
        id,
        currentPassword
      });
      return response.data.valid; // Suponiendo que el backend retorna { valid: true/false }
    } catch (error) {
      console.error('Error validating current password:', error);
      return false;
    }
  };

  const handleConfirmSave = async () => {
    setShowModal(false);

    // Validar contraseña actual
    const isCurrentPasswordValid = await validateCurrentPassword();
    if (!isCurrentPasswordValid) {
      setMessage('Contraseña errónea');
      return;
    }

    const pacienteData = {
      id,
      nombre,
      ApPat,
      ApMat,
      tele,
      email,
      ...(newPassword && { newPassword }), // Solo incluir newPassword si se ha ingresado
    };

    mostrarAnimacionCarga();
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/paciente/actualizar', pacienteData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (response.data.error) {
        setMessage('Contraseña errónea');
      } else {
        setMessage('Cambios guardados');
        navigate('/profile');
      }
    } catch (error) {
      setMessage('Contraseña errónea');
      console.error('Error saving paciente:', error);
    } finally {
      ocultarAnimacionCarga();
    }
  };

  const handleCancelSave = () => {
    setShowModal(false);
  };

  const goToHome = () => {
    navigate('/home');
  };

  return (
    <div className="paciente-form-container">
      <div className="regresar-button-container">
        <button
          type="button"
          onClick={goToHome}
          className="regresar-button"
        >
          Regresar
        </button>
      </div>
      <form onSubmit={handleSubmit} className="card">
        <h2 className="form-title">Editar Usuario</h2>
        {message && <p className={message === 'Cambios guardados' ? 'success' : 'error'}>{message}</p>}
        <div className="field">
          <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} className="input-field" placeholder="Nombre" required readOnly />
        </div>
        <div className="field">
          <input type="text" value={ApPat} onChange={(e) => setApPat(e.target.value)} className="input-field" placeholder="Apellido Paterno" required readOnly />
        </div>
        <div className="field">
          <input type="text" value={ApMat} onChange={(e) => setApMat(e.target.value)} className="input-field" placeholder="Apellido Materno" required readOnly />
        </div>
        <div className="field">
          <input 
            type="text" 
            value={tele} 
            onChange={(e) => setTele(e.target.value.replace(/\D/g, ''))} 
            className="input-field" 
            placeholder="Teléfono" 
            required 
          />
        </div>
        <div className="field">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" placeholder="Email" required readOnly />
        </div>
        <div className="field password-field">
          <input 
            type={showCurrentPassword ? "text" : "password"} 
            value={currentPassword} 
            onChange={(e) => setCurrentPassword(e.target.value)} 
            className="input-field" 
            placeholder="Contraseña Actual" 
            required
          />
          <button 
            type="button" 
            onClick={() => setShowCurrentPassword(!showCurrentPassword)} 
            className="toggle-password-button"
          >
            {showCurrentPassword ? "Ocultar" : "Mostrar"}
          </button>
        </div>
        <div className="field password-field">
          <input 
            type={showNewPassword ? "text" : "password"} 
            value={newPassword} 
            onChange={(e) => setNewPassword(e.target.value)} 
            className="input-field" 
            placeholder="Nueva Contraseña (Opcional)" 
          />
          <button 
            type="button" 
            onClick={() => setShowNewPassword(!showNewPassword)} 
            className="toggle-password-button"
          >
            {showNewPassword ? "Ocultar" : "Mostrar"}
          </button>
        </div>
        <button type="submit" className="btn">Guardar cambios</button>
      </form>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Confirmar Guardado</h2>
            <p>¿Estás seguro de que deseas guardar los cambios?</p>
            <button className="btn" onClick={handleConfirmSave}>Sí</button>
            <button className="btn" onClick={handleCancelSave}>No</button>
          </div>
        </div>
      )}

      <style>
        {`
          .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
          }
          .modal-content {
            background: white;
            padding: 20px;
            border-radius: 8px;
            text-align: center;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            z-index: 1001;
          }
          .modal-content .btn {
            margin: 10px;
          }
          .password-field {
            display: flex;
            align-items: center;
          }
          .toggle-password-button {
            margin-left: 10px;
            cursor: pointer;
            background: none;
            border: none;
            color: blue;
            text-decoration: underline;
          }
          .success {
            color: green;
          }
          .error {
            color: red;
          }
        `}
      </style>
    </div>
  );
}

export default EditProfile;

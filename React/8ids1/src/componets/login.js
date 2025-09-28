import React, { useState, useEffect, useRef } from 'react';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom';
import Axios from 'axios';
import './login.css';
import GoogleLog from './googleLog';
import { mostrarAnimacionCarga, ocultarAnimacionCarga } from './animacion';
window.location.hash="no-back-button";
window.location.hash="Again-No-back-button";//esta linea es necesaria para chrome
window.onhashchange=function(){window.location.hash="no-back-button";}
function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [googleError, setGoogleError] = useState('');
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isDisabled, setIsDisabled] = useState(false); // Estado para deshabilitar el botón
  const videoRefs = [useRef(null), useRef(null), useRef(null)];

  const navigate = useNavigate();

  useEffect(() => {
    // Manejo del video
    const handleVideoEnd = () => {
      setCurrentVideo((prevVideo) => (prevVideo + 1) % 3);
    };

    videoRefs.forEach((ref) => {
      if (ref.current) {
        ref.current.addEventListener('ended', handleVideoEnd);
      }
    });

    return () => {
      videoRefs.forEach((ref) => {
        if (ref.current) {
          ref.current.removeEventListener('ended', handleVideoEnd);
        }
      });
    };
  }, []);

  useEffect(() => {
    if (videoRefs[currentVideo].current) {
      videoRefs[currentVideo].current.play();
    }
  }, [currentVideo]);

  useEffect(() => {
    // Manejo de la navegación
    const handlePopState = (e) => {
      e.preventDefault();
      navigate('/home'); // Redirige al usuario a la página deseada
    };

    window.history.replaceState(null, '', window.location.href);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [navigate]);

  const handleRegister = () => {
    navigate('/register');
  };

  const loginValidate = async (e) => {
    e.preventDefault();
    mostrarAnimacionCarga();

    try {
      const response = await Axios.post('http://127.0.0.1:8000/api/login', {
        email: email,
        password: password,
      });

      if (response.data.acceso === 'ok') {
        const pacienteResponse = await Axios.get(`http://127.0.0.1:8000/api/pacientes?email=${email}`);

        if (pacienteResponse.data) {
          const { nombre, ApPat, ApMat } = pacienteResponse.data;
          const fullName = `${nombre} ${ApPat} ${ApMat}`;
          localStorage.setItem('username', fullName);
        } else {
          localStorage.setItem('username', response.data.nombreUsuario);
        }

        localStorage.setItem('token', response.data.token);
        localStorage.setItem('email', email);
        localStorage.setItem('password', password);

        navigate('/home');
      } else {
        setError(response.data.error);
      }
    } catch (error) {
      if (error.response) {
        setError('Ocurrió un error con el servidor: ' + error.response.data.message);
      } else if (error.request) {
        setError('No se recibió ninguna respuesta del servidor');
      } else {
        setError('Ocurrió un error con la solicitud: ' + error.message);
      }
    } finally {
      ocultarAnimacionCarga();
    }
  };

  const handleGoogleSuccess = async (token) => {
    mostrarAnimacionCarga();
    try {
      const res = await Axios.post('http://127.0.0.1:8000/api/google-login', { tokenId: token });
  
      if (res.data.acceso === 'ok') {
        const pacienteResponse = await Axios.get(`http://127.0.0.1:8000/api/pacientes?email=${res.data.email}`);
  
        if (pacienteResponse.data) {
          const { nombre, ApPat, ApMat } = pacienteResponse.data;
          const fullName = `${nombre} ${ApPat} ${ApMat}`;
          sessionStorage.setItem('username', fullName);
        } else {
          sessionStorage.setItem('username', res.data.nombreUsuario);
        }
  
        sessionStorage.setItem('token', res.data.token);
        navigate('/home', { replace: true });
      } else {
        setGoogleError(res.data.error);
      }
    } catch (error) {
      if (error.response) {
        setGoogleError('Ocurrió un error con el servidor: ' + error.response.data.message);
      } else if (error.request) {
        setGoogleError('No se recibió ninguna respuesta del servidor');
      } else {
        setGoogleError('Ocurrió un error con la solicitud: ' + error.message);
      }
    } finally {
      ocultarAnimacionCarga();
    }
  };
  

  const handleGoogleFailure = (response) => {
    setGoogleError('Ocurrió un error con la autenticación de Google: ' + response.error);
  };

  return (
    <div className="login-container">
      <div className="video-background">
        <video
          ref={videoRefs[0]}
          className={`video ${currentVideo === 0 ? 'active' : 'inactive'}`}
          src="/video/dos.mp4"
          autoPlay
          muted
        />
        <video
          ref={videoRefs[1]}
          className={`video ${currentVideo === 1 ? 'active' : 'inactive'}`}
          src="/video/uno.mp4"
          autoPlay
          muted
        />
        <video
          ref={videoRefs[2]}
          className={`video ${currentVideo === 2 ? 'active' : 'inactive'}`}
          src="/video/tres.mp4"
          autoPlay
          muted
        />
      </div>
      <div className="login-form">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img 
            src="/images/icono.png" 
            alt="Logo" 
            style={{ width: '50px', height: '50px' }} 
          />
          <h1>FARMATECC</h1>
        </div>

        <p>"Cada día trabajando por tu bienestar."</p>
        <Form onSubmit={loginValidate}>
          <FloatingLabel controlId="floatingInput" label="Correo Electrónico" className="mb-3">
            <Form.Control
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </FloatingLabel>
          <FloatingLabel controlId="floatingPassword" label="Contraseña">
            <Form.Control
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </FloatingLabel>
          {error && <p className="error-message">{error}</p>}
          {googleError && <p className="error-message">{googleError}</p>}
          <a href="#" onClick={handleRegister}>Registrarme</a>
          <Button className="btn-submit" variant="primary" type="submit" disabled={isDisabled}>Iniciar Sesión</Button>
        </Form>

        <p>
          <a href="/privacidad">Aviso de Privacidad</a>
        </p>
      </div>
    </div>
  );
}

export default Login;

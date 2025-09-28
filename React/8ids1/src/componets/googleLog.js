import React from 'react';
import GoogleLogin from 'react-google-login';
import axios from 'axios';

function GoogleLog({ onGoogleSuccess, onGoogleFailure }) {
  const clientID = "410828858484-5ul9km83qente2sovkfj9riba2i74g6i.apps.googleusercontent.com"; // Reemplaza con tu client ID

  const onSuccess = async (response) => {
    const { tokenId } = response;

    try {
      const res = await axios.post('http://127.0.0.1:8000/api/google-login', { tokenId });

      if (res.data.acceso === 'ok') {
        onGoogleSuccess(res.data.token); // Aquí se maneja el token en el componente principal
      } else {
        console.error('Error de autenticación:', res.data.error);
        onGoogleFailure('Error de autenticación: ' + res.data.error);
      }
    } catch (error) {
      console.error('Error enviando datos al servidor:', error);
      onGoogleFailure('Error enviando datos al servidor: ' + error.message);
    }
  };

  const onFailure = (response) => {
    console.error('Error durante el login con Google', response);
    const errorMessage = response.error ? response.error : 'Ocurrió un error desconocido durante el login con Google';
    onGoogleFailure(errorMessage);
  };

  return (
    <div className="google-login-container">
      <GoogleLogin
        clientId={clientID}
        buttonText="Iniciar sesión con Google"
        onSuccess={onSuccess}
        onFailure={onFailure}
        cookiePolicy={'single_host_origin'}
      />
    </div>
  );
}

export default GoogleLog;

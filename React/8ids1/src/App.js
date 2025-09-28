import logo from './logo.svg';
import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom'; // Importa BrowserRouter, Routes y Route

// Importa tus componentes correctos desde sus ubicaciones
import login from './componets/login';
import home from './componets/home';
import register from './componets/registro';
import Privacidad from './componets/privacidad';
import 'bootstrap/dist/css/bootstrap.min.css';
import cita from './componets/cita';
import citas from './componets/citas';
import medicamentos from './componets/medicamentos';
import { logToServer } from './services/LogService'; // Asegúrate de que esta ruta es correcta
import EditProfile from './componets/editprofile';
import Editsucessful from './componets/editsucessful';
import Politicas from './componets/politicas';
import Informacion from './componets/informacion';
function App() {
    const handleClick = () => {
        const logMessage = 'Este es un mensaje de log desde React';
        logToServer(logMessage);
    };
//<button onClick={handleClick}>Log Message</button>

    return (
        <div className="App">
 

            <BrowserRouter>
                <Routes>
                <Route path="/login" Component={login}></Route>
                <Route path="/" Component={login}></Route>
                <Route path="/home" Component={home}></Route>
                <Route path="/register" Component={register}></Route>
                <Route path='/cita' Component={cita}></Route>
                <Route path='/citas' Component={citas}></Route>
                <Route path='/medicamentos' Component={medicamentos}></Route>
                <Route path='/profile' Component={EditProfile}></Route>
                <Route path='/successful' Component={Editsucessful}></Route>
                <Route path='/privacidad' Component={Privacidad}></Route>
                <Route path='/informacion' Component={Informacion}></Route>
                <Route path='/politicas' Component={Politicas}></Route>
              </Routes>
                
            </BrowserRouter>
        </div>
    );
}

export default App;

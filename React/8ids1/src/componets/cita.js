import axios from 'axios';
import './cita.css';
import React, { useEffect, useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
import { mostrarAnimacionCarga, ocultarAnimacionCarga } from './animacion';

const logToServer = async (logData) => {
    try {
        const response = await axios.post('http://127.0.0.1:8000/api/log', logData);
        console.log('Log saved:', response.data);
    } catch (error) {
        console.error('Error logging to server:', error.response ? error.response.data : error.message);
    }
};

function Cita() {
    const [especialidades, setEspecialidades] = useState([]);
    const [fecha, setFecha] = useState('');
    const [especialidadSeleccionada, setEspecialidadSeleccionada] = useState('');
    const [nombreUsuario, setNombreUsuario] = useState('');
    const [error, setError] = useState(null);
    const [mensajeExito, setMensajeExito] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false); // Nuevo estado para desactivar el botón
    const navigate = useNavigate();

    useEffect(() => {
        mostrarAnimacionCarga();
        obtenerEspecialidades();
        obtenerUsuario();
        ocultarAnimacionCarga();
    }, []);

    const obtenerEspecialidades = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/especialidades');
            setEspecialidades(response.data);
        } catch (error) {
            console.error('Error fetching especialidades:', error.response ? error.response.data : error.message);
        }
    };

    const obtenerUsuario = async () => {
        const token = localStorage.getItem('token');
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/user', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            setNombreUsuario(response.data.name);
        } catch (error) {
            console.error('Error fetching user data:', error.response ? error.response.data : error.message);
        }
    };

    const fnGuardarCita = async (e) => {
        e.preventDefault();
        if (!especialidadSeleccionada || !fecha) {
            setError('Debe seleccionar una especialidad y una fecha');
            return;
        }

        setIsSubmitting(true); // Desactivar el botón de envío
        mostrarAnimacionCarga();
        try {
            const responseVerificacion = await axios.get('http://127.0.0.1:8000/api/citas/validar', {
                params: {
                    id_espe: especialidadSeleccionada,
                    fech: fecha
                }
            });

            if (responseVerificacion.data.existe) {
                setError('Ya existe una cita para esta especialidad en la misma fecha');
                ocultarAnimacionCarga();
                setIsSubmitting(false); // Volver a activar el botón de envío
                return;
            }

            const responseGuardar = await axios.post('http://127.0.0.1:8000/api/citas/guardar', {
                id_espe: especialidadSeleccionada,
                fech: fecha,
                comentario: nombreUsuario
            });

            if (responseGuardar.data.success) {
                setError(null);
                setEspecialidadSeleccionada('');
                setFecha('');
                setMensajeExito('Cita generada exitosamente');
                const logData = {
                    message: 'Cita guardada exitosamente',
                    cita: responseGuardar.data.cita
                };
                logToServer(logData);
                window.location.reload();
            } else {
                setError(responseGuardar.data.message || 'Error al guardar la cita');
            }
        } catch (error) {
            if (error.response && error.response.status === 400) {
                setError('Ya existe una cita para esta especialidad en la misma fecha');
            } else {
                setError('Error al guardar la cita');
            }
            console.error('Error saving cita:', error.response ? error.response.data : error.message);
        } finally {
            ocultarAnimacionCarga();
            setIsSubmitting(false); // Volver a activar el botón de envío
        }
    };

    const goToHome = () => {
        navigate('/home');
    };

    useEffect(() => {
        const handleResize = () => {
            const mainContainer = document.querySelector('.main-container');
            if (mainContainer) {
                if (window.innerHeight < mainContainer.scrollHeight) {
                    mainContainer.style.overflowY = 'auto';
                } else {
                    mainContainer.style.overflowY = 'hidden';
                }
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize();

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div>
            <div className="regresar-button-container">
                <button
                    type="button"
                    onClick={goToHome}
                    className="regresar-button"
                >
                    Regresar
                </button>
            </div>
            <Container className='main-container'>
                <h1 className='mt-4'>Generar Cita</h1>
                <Form onSubmit={fnGuardarCita}>
                    <Form.Group controlId='frmEspecialidad'>
                        <Form.Label>Especialidad</Form.Label>
                        <Form.Control 
                            as='select' 
                            value={especialidadSeleccionada} 
                            onChange={(e) => setEspecialidadSeleccionada(e.target.value)}
                        >
                            <option value="">Seleccione una especialidad</option>
                            {especialidades.map((especialidad) => (
                                <option key={especialidad.id} value={especialidad.id}>{especialidad.nombre}</option>
                            ))}
                        </Form.Control>
                    </Form.Group>
                    <Form.Group controlId='frmFecha'>
                        <Form.Label>Fecha</Form.Label>
                        <Form.Control 
                            type='date' 
                            value={fecha} 
                            onChange={(e) => setFecha(e.target.value)} 
                        />
                    </Form.Group>
                    <br />
                    {error && <div className="error-message">{error}</div>}
                    {mensajeExito && <div className="success-message">{mensajeExito}</div>}
                    <Button type="submit" disabled={isSubmitting}>Guardar Cita</Button> {/* Desactivar el botón durante la solicitud */}
                </Form>
            </Container>
        </div>
    );
}

export default Cita;

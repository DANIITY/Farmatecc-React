import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import './registro.css';
import { Modal, Button, Form } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function EditarPerfilModal({ show, handleClose, user, updateUser }) {
    const [formData, setFormData] = useState({
        name: user.name,
        email: user.email,
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert('Las contraseñas no coinciden.');
            return;
        }
        try {
            // Aquí podrías llamar a una API para actualizar el perfil del usuario
            updateUser(formData);
            handleClose();
        } catch (error) {
            console.error('Error updating profile:', error);
        }
    };

    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Editar Perfil</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form onSubmit={handleSubmit}>
                    <Form.Group controlId="formName">
                        <Form.Label>Nombre</Form.Label>
                        <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>
                    <Form.Group controlId="formEmail">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>
                    <Form.Group controlId="formPassword">
                        <Form.Label>Contraseña</Form.Label>
                        <Form.Control
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>
                    <Form.Group controlId="formConfirmPassword">
                        <Form.Label>Confirmar Contraseña</Form.Label>
                        <Form.Control
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>
                    <Button variant="primary" type="submit">
                        Guardar
                    </Button>
                </Form>
            </Modal.Body>
        </Modal>
    );
}

function PacienteForm() {
    const [nombre, setNombre] = useState('');
    const [ApPat, setApPat] = useState('');
    const [ApMat, setApMat] = useState('');
    const [tele, setTele] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmacion, setPasswordConfirmacion] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { id } = useParams();
    const navigate = useNavigate();
    const [currentVideo, setCurrentVideo] = useState(0);
    const videoRefs = [useRef(null), useRef(null), useRef(null)];

    const [showModal, setShowModal] = useState(false);
    const handleShowModal = () => setShowModal(true);
    const handleCloseModal = () => setShowModal(false);

    const updateUser = (updatedUser) => {
        setNombre(updatedUser.name);
        setEmail(updatedUser.email);
        // Actualiza otros campos si es necesario
    };

    useEffect(() => {
        if (id) {
            axios.get(`http://127.0.0.1:8000/api/paciente/usuario/${id}`)
                .then(response => {
                    const paciente = response.data;
                    setNombre(paciente.nombre);
                    setApPat(paciente.ApPat);
                    setApMat(paciente.ApMat);
                    setTele(paciente.tele);
                    setEmail(paciente.user.email);
                })
                .catch(error => console.error('Error fetching paciente:', error));
        }
    }, [id]);

    useEffect(() => {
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

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== passwordConfirmacion) {
            setError('Las contraseñas no coinciden.');
            return;
        }

        setLoading(true);
        const pacienteData = {
            nombre,
            ApPat,
            ApMat,
            tele,
            email,
            password,
            password_confirmation: passwordConfirmacion,
        };

        try {
            if (id) {
                await axios.put(`http://127.0.0.1:8000/api/paciente/${id}`, pacienteData);
            } else {
                await axios.post('http://127.0.0.1:8000/api/paciente/guardar', pacienteData);
            }
            navigate('/login');
        } catch (error) {
            if (error.response && error.response.data && error.response.data.errors) {
                const errors = error.response.data.errors;
                if (errors.email) {
                    setError('Este correo ya existe.');
                } else if (errors.password_confirmation) {
                    setError('La confirmación de la contraseña fue rechazada.');
                } else {
                    setError(Object.values(errors).flat().join(' '));
                }
            } else if (error.response && error.response.data && error.response.data.message) {
                setError(error.response.data.message);
            } else {
                setError('Intente con otro correo por favor.');
            }
            console.error('Error saving paciente:', error);
        }

        setLoading(false);
    };

    const handleDelete = async () => {
        if (id) {
            try {
                await axios.post(`http://127.0.0.1:8000/api/paciente/borrar`, { id });
                navigate('/login');
            } catch (error) {
                setError('Error al eliminar el paciente.');
                console.error('Error deleting paciente:', error);
            }
        }
    };

    return (
        <div className="paciente-form-container">
            {loading && (
                <div className="loading-overlay">
                    <div className="spinner"></div>
                </div>
            )}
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
            <div className="regresar-button-container">
                <button
                    type="button"
                    onClick={() => navigate('/login')}
                    className="regresar-button"
                >
                    Regresar
                </button>
            
            </div>
            <form className="card" onSubmit={handleSubmit}>
                <h1>Registrar Usuario</h1>
                {error && <p>{error}</p>}
                <div className="field">
                    <input
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        className="input-field"
                        placeholder="Nombre"
                        required
                    />
                </div>
                <div className="field">
                    <input
                        type="text"
                        value={ApPat}
                        onChange={(e) => setApPat(e.target.value)}
                        className="input-field"
                        placeholder="Apellido Paterno"
                        required
                    />
                </div>
                <div className="field">
                    <input
                        type="text"
                        value={ApMat}
                        onChange={(e) => setApMat(e.target.value)}
                        className="input-field"
                        placeholder="Apellido Materno"
                        required
                    />
                </div>
                <div className="field">
                    <input
                        type="tel"
                        value={tele}
                        onChange={(e) => {
                            const value = e.target.value;
                            if (/^\d*$/.test(value)) {
                                setTele(value);
                            }
                        }}
                        className="input-field"
                        placeholder="Teléfono"
                        required
                    />
                </div>
                <div className="field">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="input-field"
                        placeholder="Email"
                        required
                    />
                </div>
                <div className="field">
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="input-field"
                        placeholder="Contraseña"
                        required
                    />
                </div>
                <div className="field">
                    <input
                        type="password"
                        value={passwordConfirmacion}
                        onChange={(e) => setPasswordConfirmacion(e.target.value)}
                        className="input-field"
                        placeholder="Confirmar Contraseña"
                        required
                    />
                </div>
                <button type="submit" className="btn">Guardar</button>
                {id && <button type="button" onClick={handleDelete} className="btn btn-link">Eliminar</button>}
            </form>
            <EditarPerfilModal
                show={showModal}
                handleClose={handleCloseModal}
                user={{ name: nombre, email }}
                updateUser={updateUser}
            />
        </div>
    );
}

export default PacienteForm;

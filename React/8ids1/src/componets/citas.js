import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Container, Table, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './estado.css';
import { useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { mostrarAnimacionCarga, ocultarAnimacionCarga } from './animacion';

const Cita = () => {
    const [username, setUsername] = useState('');
    const [userData, setUserData] = useState({});
    const [especialidades, setEspecialidades] = useState([]);
    const [citas, setCitas] = useState([]);
    const [filteredCitas, setFilteredCitas] = useState([]);
    const [doctores, setDoctores] = useState([]);
    const [consultorios, setConsultorios] = useState([]);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }

        const fetchUserData = async () => {
            mostrarAnimacionCarga();
            await obtenerConsultorios(); // Asegúrate de que esta llamada se haga antes de obtener las citas
            try {
                const response = await axios.get('http://127.0.0.1:8000/api/user', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                const user = response.data;
                setUsername(user.name.trim());
                setUserData(user);
                obtenerEspecialidades();
                obtenerCitas();
                obtenerDoctores();
            } catch (error) {
                console.error('Error al obtener los datos del usuario:', error);
                setError('Error al obtener los datos del usuario: ' + (error.response?.data?.message || error.message));
                navigate('/login');
            } finally {
                ocultarAnimacionCarga();
            }
        };

        fetchUserData();
    }, [navigate]);
    

    const obtenerEspecialidades = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/especialidades');
            setEspecialidades(response.data);
        } catch (error) {
            console.error('Error al obtener las especialidades:', error);
            setError('Error al obtener las especialidades: ' + (error.response?.data?.message || error.message));
        }
    };

    const obtenerCitas = async () => {
        mostrarAnimacionCarga();
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                throw new Error('Token no encontrado');
            }

            const response = await axios.get('http://127.0.0.1:8000/api/citas', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            console.log('Citas obtenidas:', response.data.citas);
            const citas = response.data.citas;
            setCitas(citas);
            filtrarCitasPorComentario(citas);
        } catch (error) {
            console.error('Error al obtener las citas:', error);
            setError('Error al obtener las citas: ' + (error.response?.data?.message || error.message));
        } finally {
            ocultarAnimacionCarga();
        }
    };

    const obtenerConsultorios = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/consultorios');
            console.log('Consultorios obtenidos:', response.data); // Verifica los datos aquí
            setConsultorios(response.data);
        } catch (error) {
            console.error('Error al obtener los consultorios:', error);
            setError('Error al obtener los consultorios: ' + (error.response?.data?.message || error.message));
        }
    };

    const obtenerNombreEspecialidad = (id_espe) => {
        const especialidad = especialidades.find(espe => espe.id === id_espe);
        return especialidad ? especialidad.nombre : 'Especialidad no disponible';
    };

    const obtenerNombreDoctor = (id_doc) => {
        const doctor = doctores.find(doc => doc.id === id_doc);
        return doctor ? doctor.nombre : 'Doctor no disponible';
    };

    const obtenerNombreConsultorio = (id_con) => {
        console.log('ID del consultorio:', id_con);
        const consultorio = consultorios.find(cons => cons.id === id_con);
        console.log('Consultorio encontrado:', consultorio);
        return consultorio ? consultorio.numero : 'Consultorio no disponible';
    };

    const obtenerDoctores = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/doctores');
            setDoctores(response.data);
        } catch (error) {
            console.error('Error al obtener los doctores:', error);
            setError('Error al obtener los doctores: ' + (error.response?.data?.message || error.message));
        }
    };

    const filtrarCitasPorComentario = (citas) => {
        console.log('Nombre del usuario:', username);
        const citasFiltradas = citas.filter(cita => {
            const comentario = cita.comentario || '';
            console.log(`Comentario: "${comentario}"`);
            return comentario.includes(username);
        });
        setFilteredCitas(citasFiltradas);
        console.log('Citas filtradas:', citasFiltradas);
    };

    const exportarPDF = () => {
        const doc = new jsPDF({
            orientation: 'landscape',
            unit: 'pt',
            format: 'letter'
        });

        // URL de la imagen
        const imgURL = `${window.location.origin}/images/icono.png`;

        // Crear una imagen HTML para cargar el archivo
        const img = new Image();
        img.src = imgURL;

        img.onload = () => {
            // Agregar la imagen al documento
            const imgWidth = 50;
            const imgHeight = 50;
            const imgX = 40;
            const imgY = 20;

            doc.addImage(img, 'PNG', imgX, imgY, imgWidth, imgHeight); // Ajusta las posiciones y tamaño según sea necesario

            // Agregar el texto junto a la imagen
            const textX = imgX + imgWidth + 10; // Ajusta la posición del texto después de la imagen
            const textY = imgY + (imgHeight / 2) + 6; // Centrar el texto verticalmente con la imagen
            doc.setFontSize(18);
            doc.text('FARMATECC', textX, textY);

            // Agregar el resto del contenido
            doc.setFontSize(18);
            doc.text('Citas generadas', 40, imgY + imgHeight + 20);
            doc.setFontSize(12);
            doc.text(`Nombre del paciente: ${username}`, 40, imgY + imgHeight + 40);
            doc.text('El siguiente documento avala que tiene una cita con un doctor asignado.', 40, imgY + imgHeight + 60);
            doc.text('Cualquier duda o aclaración contactarse al siguiente correo: farmatecc@gmail.com.', 40, imgY + imgHeight + 80);

            const columns = [
                { header: '# Cita', dataKey: 'index' },
                { header: 'Especialidad', dataKey: 'especialidad' },
                { header: 'Fecha', dataKey: 'fecha' },
                { header: 'Doctor Asignado', dataKey: 'doctor' },
                { header: 'Consultorio', dataKey: 'consultorio' }
            ];

            const rows = filteredCitas.map((cita, index) => ({
                index: index + 1,
                especialidad: obtenerNombreEspecialidad(cita.id_espe),
                fecha: cita.fech,
                doctor: obtenerNombreDoctor(cita.id_doc),
                consultorio: obtenerNombreConsultorio(cita.id_con) // Asegúrate de usar la función correcta
            }));

            doc.autoTable({
                head: [columns.map(col => col.header)],
                body: rows.map(row => columns.map(col => row[col.dataKey])),
                startY: imgY + imgHeight + 100,
                theme: 'striped',
                headStyles: {
                    fillColor: [0, 0, 0],
                    textColor: [255, 255, 255]
                },
                styles: {
                    overflow: 'linebreak',
                    cellPadding: 4,
                    fontSize: 10,
                    minCellHeight: 20,
                    halign: 'center',
                    valign: 'middle'
                }
            });

            // Agregar leyenda en el borde inferior
            const pageHeight = doc.internal.pageSize.height;
            doc.setFontSize(10);
            doc.text('Todos los derechos son reservados a FARMATECC', 40, pageHeight - 20);

            doc.save('citas.pdf');
        };

        img.onerror = () => {
            console.error('Error al cargar la imagen.');
        };
    };
    
    
    return (
        <div>
            <div className="regresar-button-container">
                <button
                    type="button"
                    onClick={() => navigate('/home')}
                    className="regresar-button"
                >
                    Regresar
                </button>
            </div>
            <Container className='mt-4 main-container'>
                <h2 className='mt-4'>Estado de citas</h2>
                {error && <p className="text-danger">{error}</p>}
                <Button onClick={exportarPDF} className="mb-3">Exportar a PDF</Button>
                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th># Cita</th>
                            <th>Especialidad</th>
                            <th>Fecha</th>
                            <th>Doctor Asignado</th>
                            <th>Consultorio</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredCitas.length > 0 ? (
                            filteredCitas.map((cita, index) => (
                                <tr key={cita.id}>
                                    <td>{index + 1}</td>
                                    <td>{obtenerNombreEspecialidad(cita.id_espe)}</td>
                                    <td>{cita.fech}</td>
                                    <td>{obtenerNombreDoctor(cita.id_doc)}</td>
                                    <td>{obtenerNombreConsultorio(cita.id_con)}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5">No hay citas disponibles.</td>
                            </tr>
                        )}
                    </tbody>
                </Table>
            </Container>
            <Container className='mt-3 main-container'>
                <p style={{ color: 'black' }}>Indicaciones:</p>
                <p style={{ color: 'black' }}>1° Este apartado se mostrarán el estatus de tus citas que generó anteriormente.</p>
                <p style={{ color: 'black' }}>2° Al ser aprobada la cita, se mostrará el nombre del doctor y consultorio asignado.</p>
                <p style={{ color: 'black' }}>3° En caso de ser rechazada, no se mostrará información alguna del doctor o consultorio asignado, y deberá generarse otra cita.</p>
                <p style={{ color: 'black' }}>4° Podrá exportar sus citas en PDF las veces que desee.</p>
            </Container>
        </div>
    );
};

export default Cita;

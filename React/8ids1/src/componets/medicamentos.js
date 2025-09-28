import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Container, Table } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
import { mostrarAnimacionCarga, ocultarAnimacionCarga } from './animacion'; // Asegúrate de que la ruta sea correcta
import jsPDF from 'jspdf';
import 'jspdf-autotable';

function MedicamentosRecetados() {
    const [medicamentosRecetados, setMedicamentosRecetados] = useState([]);
    const [citas, setCitas] = useState([]);
    const [medicamentos, setMedicamentos] = useState([]);
    const [error, setError] = useState(null);
    const [token, setToken] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const email = localStorage.getItem('email');
        const password = localStorage.getItem('password');

        if (email && password) {
            obtenerToken(email, password);
        } else {
            navigate('/login');
        }
    }, [navigate]);

    useEffect(() => {
        if (isAuthenticated) {
            obtenerCitas();
        }
    }, [isAuthenticated]);

    useEffect(() => {
        if (citas.length > 0) {
            obtenerMedicamentosRecetados();
            obtenerMedicamentos();
        }
    }, [citas]);

    const obtenerToken = async (email, password) => {
        mostrarAnimacionCarga();
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/login', {
                email,
                password
            });
            const token = response.data.token;
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            setToken(token);
            setIsAuthenticated(true);
        } catch (error) {
            console.error('Error obteniendo el token:', error.response ? error.response.data : error.message);
            setError('Error obteniendo el token.');
        } finally {
            ocultarAnimacionCarga();
        }
    };

    const obtenerMedicamentosRecetados = async () => {
        mostrarAnimacionCarga();
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/materiales_recetado');
            const medicamentosFiltrados = response.data.filter(medRec => 
                citas.some(cita => cita.id === medRec.id_cit)
            );
            setMedicamentosRecetados(medicamentosFiltrados);
        } catch (error) {
            console.error('Error fetching medicamentos recetados:', error.response ? error.response.data : error.message);
        } finally {
            ocultarAnimacionCarga();
        }
    };

    const obtenerCitas = async () => {
        mostrarAnimacionCarga();
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/citas');
            setCitas(response.data.citas);
        } catch (error) {
            console.error('Error fetching citas:', error.response ? error.response.data : error.message);
        } finally {
            ocultarAnimacionCarga();
        }
    };

    const obtenerMedicamentos = async () => {
        mostrarAnimacionCarga();
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/medicamentos');
            setMedicamentos(response.data);
        } catch (error) {
            console.error('Error fetching medicamentos:', error.response ? error.response.data : error.message);
        } finally {
            ocultarAnimacionCarga();
        }
    };

    const obtenerNombreCita = (id_cit) => {
        const cita = citas.find(c => c.id === id_cit);
        return cita ? `Cita ${cita.id}` : 'Cita no disponible';
    };

    const obtenerNombreMedicamento = (id_medi) => {
        const medicamento = medicamentos.find(m => m.id === id_medi);
        return medicamento ? medicamento.descripcion : 'Medicamento no disponible';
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
            doc.text('Medicamentos Recetados', 40, imgY + imgHeight + 20);
            doc.setFontSize(12);
            const user = 'Nombre del paciente';
            doc.text(`Nombre del paciente: ${user}`, 40, imgY + imgHeight + 40);
            doc.text('El siguiente documento avala que el paciente requiere de este medicamento.', 40, imgY + imgHeight + 60);
            doc.text('Cualquier duda o aclaración contactarse al siguiente correo: farmatecc@gmail.com.', 40, imgY + imgHeight + 80);
            const columns = [
                { header: '#', dataKey: 'index' },
                { header: '# Cita', dataKey: 'cita' },
                { header: 'Medicamento', dataKey: 'medicamento' },
                { header: 'Cantidad', dataKey: 'cantidad' },
                { header: 'Unidad', dataKey: 'unidad' },
                { header: 'Cada', dataKey: 'cada' },
                { header: 'Por Día', dataKey: 'pordia' }
            ];

            const rows = medicamentosRecetados.map((medRec, index) => ({
                index: index + 1,
                cita: obtenerNombreCita(medRec.id_cit),
                medicamento: obtenerNombreMedicamento(medRec.id_medi),
                cantidad: medRec.caant,
                unidad: medRec.uni,
                cada: medRec.cada,
                pordia: medRec.pordias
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

            doc.save('medicamentos_recetados.pdf');
        };

        img.onerror = () => {
            console.error('Error al cargar la imagen.');
        };
    };

    return (
        <div>
            {!isAuthenticated ? (
                <Container className='mt-4'>
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                </Container>
            ) : (
                <Container className='mt-4 main-container'>
                    <div className="regresar-button-container">
                        <button
                            type="button"
                            onClick={() => navigate('/home')}
                            className="regresar-button"
                        >
                            Regresar
                        </button>
                    </div>
                    <h2 className='mt-4'>Medicamentos Recetados</h2>
                    <button onClick={exportarPDF} className="btn btn-primary mb-3">Exportar a PDF</button>
                    <Table striped bordered hover>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th># Cita</th>
                                <th>Medicamento</th>
                                <th>Cantidad</th>
                               
                                <th>Cada</th>
                                <th>Por Día</th>
                            </tr>
                        </thead>
                        <tbody>
                            {medicamentosRecetados.length > 0 ? (
                                medicamentosRecetados.map((medRec, index) => (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{obtenerNombreCita(medRec.id_cit)}</td>
                                        <td>{obtenerNombreMedicamento(medRec.id_medi)}</td>
                                        <td>{medRec.caant}</td>
                                        
                                        <td>{medRec.cada}</td>
                                        <td>{medRec.pordias}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" style={{ textAlign: 'center' }}>No hay medicamentos recetados disponibles para tus citas</td>
                                </tr>
                            )}
                        </tbody>
                    </Table>
                </Container>
            )}
        </div>
    );
}

export default MedicamentosRecetados;

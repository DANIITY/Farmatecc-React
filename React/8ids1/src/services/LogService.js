import axios from 'axios';

export const logToServer = async (logData) => {
    try {
        const response = await axios.post('http://127.0.0.1:8000/api/log', logData);
        console.log('Log saved:', response.data);
    } catch (error) {
        if (error.response) {
            console.error('Error logging to server:', error.response.data);
        } else {
            console.error('Error logging to server:', error.message);
        }
    }
};

import axios from "axios";
const base_url = 'http://localhost:3000';

// Create a new axios instance with baseURL and authorization headers.
const api = 
    axios.create({
        baseURL: base_url,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
        },
    });


export default api;
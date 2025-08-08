import { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        roleId: 2, // Default to Employee
    });
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: name === 'roleId' ? Number(value) : value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/auth/register', formData);
            navigate('/login');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="p-4 max-w-md mx-auto">
            <h2 className="text-xl mb-4">Register</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input name="name" placeholder="Name" onChange={handleChange} className="border p-2" />
                <input type="email" name="email" placeholder="Email" onChange={handleChange} className="border p-2" />
                <input type="password" name="password" placeholder="Password" onChange={handleChange} className="border p-2" />

                <select name="roleId" value={formData.roleId} onChange={handleChange} className="border p-2">
                    <option value={1}>Admin</option>
                    <option value={2}>Employee</option>
                </select>

                {error && <p className="text-red-500">{error}</p>}
                <button type="submit" className="bg-blue-500 text-white py-2">Register</button>
            </form>
        </div>
    );
};

export default Register;

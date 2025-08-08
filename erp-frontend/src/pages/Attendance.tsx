import { useState } from 'react';
import api from '../api';

const Attendance = () => {
    const [userId, setUserId] = useState('');
    const [message, setMessage] = useState('');

   const handleCheckIn = async () => {
    try {
        const token = localStorage.getItem('token');
        await api.post('/attendance/checkin', { userId: Number(userId) }, {
            headers: { Authorization: `Bearer ${token}` },
        });
        setMessage('Check-In Successful');
    } catch (error: any) {
        setMessage(error.response?.data?.message || 'Check-In Failed');
    }
};


    const handleCheckOut = async () => {
        try {
            const token = localStorage.getItem('token');
            await api.post('/attendance/checkout', { userId: Number(userId) }, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setMessage('Check-Out Successful');
        } catch (error: any) {
            setMessage(error.response?.data?.message || 'Check-Out Failed');
        }
    };

    return (
        <div className="p-8 max-w-md mx-auto">
            <h2 className="text-2xl mb-4">Attendance</h2>
            <input
                type="number"
                placeholder="User ID"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                className="border p-2 w-full mb-4"
            />
            <button onClick={handleCheckIn} className="bg-green-500 text-white py-2 px-4 mr-2">Check-In</button>
            <button onClick={handleCheckOut} className="bg-blue-500 text-white py-2 px-4">Check-Out</button>
            {message && <p className="mt-4 text-lg">{message}</p>}
        </div>
    );
};

export default Attendance;

import React, { useState } from 'react';

const ApplyLeave = () => {
    const [leaveType, setLeaveType] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [reason, setReason] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        try {
            const response = await fetch('http://localhost:5000/api/leave/apply', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({ leaveType, fromDate: startDate, toDate: endDate, reason }),
            });
            const data = await response.json();
            setMessage(data.message || 'Leave Applied Successfully');
        } catch (error) {
            setMessage('Failed to apply for leave');
            console.error(error);
        }
    };

    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold mb-4">Apply for Leave</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-sm">
                <select
                    value={leaveType}
                    onChange={(e) => setLeaveType(e.target.value)}
                    required
                    className="border p-2"
                >
                    <option value="">Select Leave Type</option>
                    <option value="Casual">Casual</option>
                    <option value="Sick">Sick</option>
                    <option value="Emergency">Emergency</option>
                </select>
                <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="border p-2"
                    required
                />
                <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="border p-2"
                    required
                />
                <textarea
                    placeholder="Reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="border p-2"
                    required
                />
                <button type="submit" className="bg-blue-500 text-white p-2 rounded">
                    Apply Leave
                </button>
            </form>
            <p className="mt-2 text-green-600">{message}</p>
        </div>
    );
};

export default ApplyLeave;

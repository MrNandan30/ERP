import React, { useEffect, useState } from 'react';

interface Leave {
    id: number;
    leaveType: string;
    startDate: string;
    endDate: string;
    reason: string;
    status: string;
}

const ViewLeaves = () => {
    const [leaves, setLeaves] = useState<Leave[]>([]);

    useEffect(() => {
        const fetchLeaves = async () => {
            const token = localStorage.getItem('token');
            try {
                const response = await fetch('http://localhost:5000/api/leave', {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    },
                });
                const data = await response.json();
                setLeaves(data);
            } catch (error) {
                console.error('Failed to fetch leaves:', error);
            }
        };

        fetchLeaves();
    }, []);

    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold mb-4">Your Leaves</h2>
            <table className="border-collapse w-full">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border p-2">Type</th>
                        <th className="border p-2">Start</th>
                        <th className="border p-2">End</th>
                        <th className="border p-2">Reason</th>
                        <th className="border p-2">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {leaves.map((leave) => (
                        <tr key={leave.id}>
                            <td className="border p-2">{leave.leaveType}</td>
                            <td className="border p-2">{leave.startDate}</td>
                            <td className="border p-2">{leave.endDate}</td>
                            <td className="border p-2">{leave.reason}</td>
                            <td className="border p-2">{leave.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ViewLeaves;

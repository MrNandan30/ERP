import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => (
    <aside className="w-64 bg-gray-200 h-screen p-4">
        <ul className="space-y-4">
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/users">Users</Link></li>
            <li><Link to="/attendance">Attendance</Link></li>
            <li><Link to="/leave">Leave</Link></li>
        </ul>
    </aside>
);

export default Sidebar;

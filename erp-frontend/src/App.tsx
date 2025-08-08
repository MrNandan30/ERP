import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Attendance from './pages/Attendance';
import ApplyLeave from './pages/Leave/ApplyLeave';
import ViewLeaves from './pages/Leave/ViewLeaves';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/users" element={<Users />} />
                <Route path="/attendance" element={<Attendance />} />
                <Route path="/apply-leave" element={<ApplyLeave />} />
                <Route path="/view-leaves" element={<ViewLeaves />} />

            </Routes>
        </Router>
    );
}

export default App;

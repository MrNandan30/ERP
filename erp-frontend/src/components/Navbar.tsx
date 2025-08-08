import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="flex gap-4 p-4 bg-gray-200">
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/attendance">Attendance</Link>
      <Link to="/leave">Leave</Link>
      <button onClick={handleLogout} className="ml-auto text-red-600">Logout</button>
    </nav>
  );
};

export default Navbar;

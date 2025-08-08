import { useNavigate } from 'react-router-dom';
import {
  Users,
  CalendarCheck,
  FilePlus2,
  ListTodo,
  LogOut,
} from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const buttons = [
    {
      label: 'View Users',
      icon: <Users className="w-5 h-5" />,
      onClick: () => navigate('/users'),
      color: 'bg-blue-500 hover:bg-blue-600',
    },
    {
      label: 'Attendance',
      icon: <CalendarCheck className="w-5 h-5" />,
      onClick: () => navigate('/attendance'),
      color: 'bg-green-500 hover:bg-green-600',
    },
    {
      label: 'Apply Leave',
      icon: <FilePlus2 className="w-5 h-5" />,
      onClick: () => navigate('/apply-leave'),
      color: 'bg-indigo-500 hover:bg-indigo-600',
    },
    {
      label: 'View My Leaves',
      icon: <ListTodo className="w-5 h-5" />,
      onClick: () => navigate('/view-leaves'),
      color: 'bg-yellow-500 hover:bg-yellow-600',
    },
    {
      label: 'Logout',
      icon: <LogOut className="w-5 h-5" />,
      onClick: handleLogout,
      color: 'bg-red-500 hover:bg-red-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-blue-100 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl p-10">
        <h1 className="text-4xl font-bold text-center text-blue-700 mb-10">
          ERP Dashboard
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
          {buttons.map((btn, index) => (
            <button
              key={index}
              onClick={btn.onClick}
              className={`flex items-center gap-3 px-6 py-4 text-white font-medium rounded-xl shadow-md transition-all duration-200 w-full justify-center ${btn.color}`}
            >
              {btn.icon}
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

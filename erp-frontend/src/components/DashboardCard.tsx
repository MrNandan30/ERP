import React from 'react';

interface DashboardCardProps {
  title: string;
  count: number;
}

const DashboardCard = ({ title, count }: DashboardCardProps) => (
  <div className="bg-white rounded-xl shadow-lg p-6 w-44 h-28 flex flex-col justify-center items-center transition duration-300 hover:scale-105 hover:shadow-2xl">
    <h3 className="font-semibold text-gray-700">{title}</h3>
    <p className="text-3xl font-bold text-blue-600">{count}</p>
  </div>
);

export default DashboardCard;

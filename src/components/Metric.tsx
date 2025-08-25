import React from 'react';

interface MetricProps {
  label: string;
  value: number;
}

const Metric: React.FC<MetricProps> = ({ label, value }) => {
  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <h3 className="text-lg font-medium text-gray-900">{label}</h3>
      <p className="mt-1 text-3xl font-semibold text-gray-700">{value}</p>
    </div>
  );
};

export default Metric;

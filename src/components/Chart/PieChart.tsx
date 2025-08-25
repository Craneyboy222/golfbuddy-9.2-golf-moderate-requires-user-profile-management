import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import 'chart.js/auto';
import { useMediaQuery } from 'react-responsive';
import { AriaAttributes, DetailedHTMLProps, HTMLAttributes } from 'react';

ChartJS.register(ArcElement, Tooltip, Legend);

interface PieChartProps {
  data: {
    labels: string[];
    datasets: {
      data: number[];
      backgroundColor: string[];
      hoverBackgroundColor: string[];
    }[];
  };
  ariaLabel: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, ariaLabel }) => {
  const isMobile = useMediaQuery({ query: '(max-width: 768px)' });

  return (
    <div className="p-4">
      <h2 className="sr-only">{ariaLabel}</h2>
      <Pie 
        data={data} 
        options={{
          responsive: true,
          plugins: {
            legend: {
              display: !isMobile,
              position: 'right',
            },
            tooltip: {
              callbacks: {
                label: function(tooltipItem) {
                  return `${tooltipItem.label}: ${tooltipItem.raw}`;
                },
              },
            },
          },
        }}
        aria-label={ariaLabel}
        role="img"
      />
    </div>
  );
};

export default PieChart;

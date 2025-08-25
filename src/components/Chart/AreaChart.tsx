import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, PointElement, LinearScale, Title } from 'chart.js';
import 'chart.js/auto';
import { useMediaQuery } from 'react-responsive';
import { AriaAttributes, DetailedHTMLProps, HTMLAttributes } from 'react';

ChartJS.register(LineElement, PointElement, LinearScale, Title);

interface AreaChartProps {
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      fill: boolean;
      backgroundColor: string;
      borderColor: string;
    }[];
  };
  ariaLabel: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, ariaLabel }) => {
  const isMobile = useMediaQuery({ query: '(max-width: 768px)' });

  return (
    <div className="p-4">
      <h2 className="sr-only">{ariaLabel}</h2>
      <Line 
        data={data} 
        options={{
          responsive: true,
          plugins: {
            legend: {
              display: !isMobile,
            },
            title: {
              display: true,
              text: ariaLabel,
            },
          },
          scales: {
            x: {
              display: true,
              title: {
                display: true,
                text: 'Time',
              },
            },
            y: {
              display: true,
              title: {
                display: true,
                text: 'Value',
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

export default AreaChart;

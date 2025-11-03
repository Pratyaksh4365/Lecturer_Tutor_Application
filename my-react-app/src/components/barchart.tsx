import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface BarChartProps {
    applicants: Map<string, number>;
}

function BarChart({ applicants }: BarChartProps) {

    // Extract labels (user names) and data (numbers) from the Map
    const labels = Array.from(applicants.keys());
    const dataValues = Array.from(applicants.values());

    const data = {
        labels,
        datasets: [
            {
                label: 'acceptences',
                data: dataValues,
                backgroundColor: 'rgba(75, 192, 192, 0.6)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top' as const,
            },
            title: {
                display: true,
                text: 'Number of Acceptence',
            },
        },
        scales: {
            y: {
                ticks: {
                    beginAtZero: true,
                    stepSize: 1, 
                },
                max: 8, 
                grid: {
                    display: false, // Remove grid lines for the y-axis
                },
            },
            x: {
                grid: {
                    display: false, // Remove grid lines for the x-axis
                },
            },
        },
    };

    return <Bar data={data} options={options} />;
}

export default BarChart;
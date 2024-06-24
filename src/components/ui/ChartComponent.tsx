import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface ChartComponentProps {
  category: string;
  data: {
    users: number;
    businesses: number;
    activities: number;
    contactForms: number;
    countries: number;
    cities: number;
    booking: {
      accepted: number;
      declined: number;
      totalProfit: string;
    };
  };
}

const ChartComponent: React.FC<ChartComponentProps> = ({ category, data }) => {
  let chartData;
  if (category === "booking") {
    chartData = {
      labels: ["Accepted", "Declined"],
      datasets: [
        {
          label: "Count",
          data: [data.booking.accepted, data.booking.declined],
          backgroundColor: [
            "rgba(75, 192, 192, 0.6)",
            "rgba(255, 99, 132, 0.6)",
          ],
          borderColor: ["rgba(75, 192, 192, 1)", "rgba(255, 99, 132, 1)"],
          borderWidth: 1,
          hoverBackgroundColor: [
            "rgba(75, 192, 192, 0.8)",
            "rgba(255, 99, 132, 0.8)",
          ],
          hoverBorderColor: ["rgba(75, 192, 192, 1)", "rgba(255, 99, 132, 1)"],
          barThickness: 20, // Adjust this value to make the bars narrower
        },
      ],
    };
  } else {
    chartData = {
      labels: [category],
      datasets: [
        {
          label: "Count",
          data: [data[category]],
          backgroundColor: "rgba(75, 192, 192, 0.6)",
          borderColor: "rgba(75, 192, 192, 1)",
          borderWidth: 1,
          hoverBackgroundColor: "rgba(75, 192, 192, 0.8)",
          hoverBorderColor: "rgba(75, 192, 192, 1)",
          barThickness: 20, // Adjust this value to make the bars narrower
        },
      ],
    };
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "top" as const,
        labels: {
          color: "#333",
          font: {
            size: 14,
          },
        },
      },
      tooltip: {
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        titleColor: "#fff",
        bodyColor: "#fff",
        borderColor: "#333",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#333",
          font: {
            size: 14,
          },
        },
      },
      y: {
        ticks: {
          color: "#333",
          font: {
            size: 14,
          },
        },
      },
    },
  };

  return (
    <div
      className="p-4 bg-white rounded shadow-lg"
      style={{ height: "500px", width: "100%" }}
    >
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default ChartComponent;

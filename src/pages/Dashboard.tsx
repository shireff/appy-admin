/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import React, { useRef, useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faBuilding,
  faClipboardCheck,
  faDollarSign,
} from "@fortawesome/free-solid-svg-icons";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { ChartData, ChartOptions } from "chart.js";
import Button from "../components/ui/Button";
import { Data, jsPDFWithAutoTable } from "../interfaces";
import { Link } from "react-router-dom";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Dashboard = () => {
  const [data, setData] = useState<Data>({
    users: 150,
    businesses: 50,
    activities: 75,
    contactForms: 20,
    countries: 10,
    cities: 50,
    booking: {
      overall: 225,
      online: 100,
      offline: 125,
      accepted: 120,
      declined: 30,
      pending: 20,
      canceled: 10,
      completed: 40,
      confirmed: 15,
    },
    revenue: 500000,
    latestBookings: [
      { name: "Booking1", booker: "John Doe", createdDate: "2024-06-27" },
      { name: "Booking2", booker: "Jane Smith", createdDate: "2024-06-26" },
      { name: "Booking3", booker: "Michael Brown", createdDate: "2024-06-25" },
      { name: "Booking4", booker: "Emily Johnson", createdDate: "2024-06-24" },
      { name: "Booking5", booker: "David Lee", createdDate: "2024-06-23" },
    ],
    latestUsers: [
      {
        name: "User1",
        email: "user1@example.com",
        phoneNumber: "123-456-7890",
      },
      {
        name: "User2",
        email: "user2@example.com",
        phoneNumber: "234-567-8901",
      },
      {
        name: "User3",
        email: "user3@example.com",
        phoneNumber: "345-678-9012",
      },
      {
        name: "User4",
        email: "user4@example.com",
        phoneNumber: "456-789-0123",
      },
      {
        name: "User5",
        email: "user5@example.com",
        phoneNumber: "567-890-1234",
      },
    ],
    latestBusinesses: [
      { name: "Business1", approved: true, createdOn: "2024-06-22" },
      { name: "Business2", approved: true, createdOn: "2024-06-21" },
      { name: "Business3", approved: false, createdOn: "2024-06-20" },
      { name: "Business4", approved: true, createdOn: "2024-06-19" },
      { name: "Business5", approved: false, createdOn: "2024-06-18" },
    ],
  });
  const lineChartRef = useRef<any>(null);
  const [activeButton, setActiveButton] = useState("All");

  const [lineData, setLineData] = useState<ChartData<"line">>({
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Accepted",
        data: [65, 59, 80, 81, 56, 55],
        fill: true,
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 2,
        tension: 0.4,
        cubicInterpolationMode: "monotone",
      },
      {
        label: "Declined",
        data: [28, 48, 40, 19, 86, 27],
        fill: true,
        backgroundColor: "rgba(255, 99, 132, 0.2)",
        borderColor: "rgba(255, 99, 132, 1)",
        borderWidth: 2,
        tension: 0.4,
        cubicInterpolationMode: "monotone",
      },
      {
        label: "Pending",
        data: [35, 45, 60, 55, 40, 50],
        fill: true,
        backgroundColor: "rgba(255, 205, 86, 0.2)",
        borderColor: "rgba(255, 205, 86, 1)",
        borderWidth: 2,
        tension: 0.4,
        cubicInterpolationMode: "monotone",
      },
      {
        label: "Canceled",
        data: [10, 20, 30, 40, 50, 60],
        fill: true,
        backgroundColor: "rgba(153, 102, 255, 0.2)",
        borderColor: "rgba(153, 102, 255, 1)",
        borderWidth: 2,
        tension: 0.4,
        cubicInterpolationMode: "monotone",
      },
      {
        label: "Completed",
        data: [15, 25, 35, 45, 55, 65],
        fill: true,
        backgroundColor: "rgba(54, 162, 235, 0.2)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 2,
        tension: 0.4,
        cubicInterpolationMode: "monotone",
      },
      {
        label: "Confirmed",
        data: [5, 15, 25, 35, 45, 55],
        fill: true,
        backgroundColor: "rgba(255, 159, 64, 0.2)",
        borderColor: "rgba(255, 159, 64, 1)",
        borderWidth: 2,
        tension: 0.4,
        cubicInterpolationMode: "monotone",
      },
      {
        label: "Online",
        data: [30, 45, 50, 70, 90, 110],
        fill: true,
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 2,
        tension: 0.4,
        cubicInterpolationMode: "monotone",
        hidden: true,
      },
      {
        label: "Offline",
        data: [50, 70, 60, 80, 100, 120],
        fill: true,
        backgroundColor: "rgba(153, 102, 255, 0.2)",
        borderColor: "rgba(153, 102, 255, 1)",
        borderWidth: 2,
        tension: 0.4,
        cubicInterpolationMode: "monotone",
        hidden: true, // Initially hide Offline dataset in legend
      },
    ],
  });

  const lineOptions: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        position: "bottom",
        ticks: {
          display: true,
        },
      },
      y: {
        ticks: {
          display: true,
        },
      },
    },
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          padding: 20,
        },
      },
      tooltip: {
        callbacks: {
          title: (tooltipItems) => tooltipItems[0].label,
          label: (tooltipItem) => {
            const index = tooltipItem.dataIndex;
            let tooltipText = "";

            tooltipItem.chart.data.datasets.forEach((dataset) => {
              const datasetLabel = dataset.label || "";
              const datasetValue = dataset.data[index];
              tooltipText += `${datasetLabel}: ${datasetValue}\n`; // Separate each dataset with a new line
            });

            return tooltipText.trim();
          },
        },
      },
    },
    elements: {
      point: {
        radius: 5,
        hoverRadius: 7,
        hitRadius: 10,
        pointStyle: "circle",
      },
    },
  };

  // const handleButtonClick = (period: string) => {
  //   setActiveButton(period);

  //   let newData: ChartData<"line"> = {
  //     labels: [],
  //     datasets: [],
  //   };

  //   switch (period) {
  //     case "All":
  //       newData = {
  //         labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  //         datasets: [
  //           {
  //             label: "Accepted",
  //             data: [65, 59, 80, 81, 56, 55],
  //             fill: true,
  //             backgroundColor: "rgba(75, 192, 192, 0.2)",
  //             borderColor: "rgba(75, 192, 192, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Declined",
  //             data: [28, 48, 40, 19, 86, 27],
  //             fill: true,
  //             backgroundColor: "rgba(255, 99, 132, 0.2)",
  //             borderColor: "rgba(255, 99, 132, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Pending",
  //             data: [35, 45, 60, 55, 40, 50],
  //             fill: true,
  //             backgroundColor: "rgba(255, 205, 86, 0.2)",
  //             borderColor: "rgba(255, 205, 86, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Canceled",
  //             data: [10, 20, 30, 40, 50, 60],
  //             fill: true,
  //             backgroundColor: "rgba(153, 102, 255, 0.2)",
  //             borderColor: "rgba(153, 102, 255, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Completed",
  //             data: [15, 25, 35, 45, 55, 65],
  //             fill: true,
  //             backgroundColor: "rgba(54, 162, 235, 0.2)",
  //             borderColor: "rgba(54, 162, 235, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Confirmed",
  //             data: [5, 15, 25, 35, 45, 55],
  //             fill: true,
  //             backgroundColor: "rgba(255, 159, 64, 0.2)",
  //             borderColor: "rgba(255, 159, 64, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //         ],
  //       };
  //       break;
  //     case "Today":
  //       newData = {
  //         labels: ["Hour 1", "Hour 2", "Hour 3", "Hour 4", "Hour 5", "Hour 6"],
  //         datasets: [
  //           {
  //             label: "Accepted",
  //             data: [10, 12, 8, 15, 20, 18],
  //             fill: true,
  //             backgroundColor: "rgba(75, 192, 192, 0.2)",
  //             borderColor: "rgba(75, 192, 192, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Declined",
  //             data: [5, 8, 6, 10, 12, 9],
  //             fill: true,
  //             backgroundColor: "rgba(255, 99, 132, 0.2)",
  //             borderColor: "rgba(255, 99, 132, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Pending",
  //             data: [3, 4, 5, 6, 4, 5],
  //             fill: true,
  //             backgroundColor: "rgba(255, 205, 86, 0.2)",
  //             borderColor: "rgba(255, 205, 86, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Canceled",
  //             data: [1, 2, 3, 4, 5, 6],
  //             fill: true,
  //             backgroundColor: "rgba(153, 102, 255, 0.2)",
  //             borderColor: "rgba(153, 102, 255, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Completed",
  //             data: [2, 3, 4, 5, 6, 7],
  //             fill: true,
  //             backgroundColor: "rgba(54, 162, 235, 0.2)",
  //             borderColor: "rgba(54, 162, 235, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Confirmed",
  //             data: [1, 2, 3, 4, 5, 6],
  //             fill: true,
  //             backgroundColor: "rgba(255, 159, 64, 0.2)",
  //             borderColor: "rgba(255, 159, 64, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //         ],
  //       };
  //       break;
  //     case "1 Week":
  //       newData = {
  //         labels: [
  //           "Day 1",
  //           "Day 2",
  //           "Day 3",
  //           "Day 4",
  //           "Day 5",
  //           "Day 6",
  //           "Day 7",
  //         ],
  //         datasets: [
  //           {
  //             label: "Accepted",
  //             data: [50, 55, 60, 65, 70, 75, 80],
  //             fill: true,
  //             backgroundColor: "rgba(75, 192, 192, 0.2)",
  //             borderColor: "rgba(75, 192, 192, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Declined",
  //             data: [20, 25, 30, 35, 40, 45, 50],
  //             fill: true,
  //             backgroundColor: "rgba(255, 99, 132, 0.2)",
  //             borderColor: "rgba(255, 99, 132, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Pending",
  //             data: [15, 18, 20, 22, 25, 28, 30],
  //             fill: true,
  //             backgroundColor: "rgba(255, 205, 86, 0.2)",
  //             borderColor: "rgba(255, 205, 86, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Canceled",
  //             data: [5, 8, 10, 12, 15, 18, 20],
  //             fill: true,
  //             backgroundColor: "rgba(153, 102, 255, 0.2)",
  //             borderColor: "rgba(153, 102, 255, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Completed",
  //             data: [8, 10, 12, 15, 18, 20, 22],
  //             fill: true,
  //             backgroundColor: "rgba(54, 162, 235, 0.2)",
  //             borderColor: "rgba(54, 162, 235, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Confirmed",
  //             data: [3, 5, 6, 8, 9, 10, 12],
  //             fill: true,
  //             backgroundColor: "rgba(255, 159, 64, 0.2)",
  //             borderColor: "rgba(255, 159, 64, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //         ],
  //       };
  //       break;
  //     case "1 Month":
  //       newData = {
  //         labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
  //         datasets: [
  //           {
  //             label: "Accepted",
  //             data: [200, 250, 300, 350],
  //             fill: true,
  //             backgroundColor: "rgba(75, 192, 192, 0.2)",
  //             borderColor: "rgba(75, 192, 192, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Declined",
  //             data: [80, 100, 120, 140],
  //             fill: true,
  //             backgroundColor: "rgba(255, 99, 132, 0.2)",
  //             borderColor: "rgba(255, 99, 132, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Pending",
  //             data: [60, 70, 80, 90],
  //             fill: true,
  //             backgroundColor: "rgba(255, 205, 86, 0.2)",
  //             borderColor: "rgba(255, 205, 86, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Canceled",
  //             data: [20, 25, 30, 35],
  //             fill: true,
  //             backgroundColor: "rgba(153, 102, 255, 0.2)",
  //             borderColor: "rgba(153, 102, 255, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Completed",
  //             data: [30, 35, 40, 45],
  //             fill: true,
  //             backgroundColor: "rgba(54, 162, 235, 0.2)",
  //             borderColor: "rgba(54, 162, 235, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Confirmed",
  //             data: [10, 12, 15, 18],
  //             fill: true,
  //             backgroundColor: "rgba(255, 159, 64, 0.2)",
  //             borderColor: "rgba(255, 159, 64, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //         ],
  //       };
  //       break;
  //     case "3 Months":
  //       newData = {
  //         labels: ["Month 1", "Month 2", "Month 3"],
  //         datasets: [
  //           {
  //             label: "Accepted",
  //             data: [600, 700, 800],
  //             fill: true,
  //             backgroundColor: "rgba(75, 192, 192, 0.2)",
  //             borderColor: "rgba(75, 192, 192, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Declined",
  //             data: [250, 300, 350],
  //             fill: true,
  //             backgroundColor: "rgba(255, 99, 132, 0.2)",
  //             borderColor: "rgba(255, 99, 132, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Pending",
  //             data: [180, 200, 220],
  //             fill: true,
  //             backgroundColor: "rgba(255, 205, 86, 0.2)",
  //             borderColor: "rgba(255, 205, 86, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Canceled",
  //             data: [70, 80, 90],
  //             fill: true,
  //             backgroundColor: "rgba(153, 102, 255, 0.2)",
  //             borderColor: "rgba(153, 102, 255, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Completed",
  //             data: [90, 100, 110],
  //             fill: true,
  //             backgroundColor: "rgba(54, 162, 235, 0.2)",
  //             borderColor: "rgba(54, 162, 235, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Confirmed",
  //             data: [35, 40, 45],
  //             fill: true,
  //             backgroundColor: "rgba(255, 159, 64, 0.2)",
  //             borderColor: "rgba(255, 159, 64, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //         ],
  //       };
  //       break;
  //     case "1 Year":
  //       newData = {
  //         labels: ["Quarter 1", "Quarter 2", "Quarter 3", "Quarter 4"],
  //         datasets: [
  //           {
  //             label: "Accepted",
  //             data: [2500, 3000, 3500, 4000],
  //             fill: true,
  //             backgroundColor: "rgba(75, 192, 192, 0.2)",
  //             borderColor: "rgba(75, 192, 192, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Declined",
  //             data: [1000, 1200, 1400, 1600],
  //             fill: true,
  //             backgroundColor: "rgba(255, 99, 132, 0.2)",
  //             borderColor: "rgba(255, 99, 132, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Pending",
  //             data: [800, 1000, 1200, 1400],
  //             fill: true,
  //             backgroundColor: "rgba(255, 205, 86, 0.2)",
  //             borderColor: "rgba(255, 205, 86, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Canceled",
  //             data: [300, 350, 400, 450],
  //             fill: true,
  //             backgroundColor: "rgba(153, 102, 255, 0.2)",
  //             borderColor: "rgba(153, 102, 255, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Completed",
  //             data: [400, 450, 500, 550],
  //             fill: true,
  //             backgroundColor: "rgba(54, 162, 235, 0.2)",
  //             borderColor: "rgba(54, 162, 235, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //           {
  //             label: "Confirmed",
  //             data: [150, 180, 210, 240],
  //             fill: true,
  //             backgroundColor: "rgba(255, 159, 64, 0.2)",
  //             borderColor: "rgba(255, 159, 64, 1)",
  //             borderWidth: 2,
  //             tension: 0.4,
  //             cubicInterpolationMode: "monotone",
  //           },
  //         ],
  //       };
  //       break;
  //     default:
  //       break;
  //   }

  //   setLineData(newData);
  // };

  const handleButtonClick = (period) => {
    setActiveButton(period);
    setLineData(getChartData(period));
  };

  const getChartData = (period) => {
    switch (period) {
      case "All":
        return {
          labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
          datasets: [
            {
              label: "Accepted",
              data: [65, 59, 80, 81, 56, 55],
              fill: true,
              backgroundColor: "rgba(75, 192, 192, 0.2)",
              borderColor: "rgba(75, 192, 192, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Declined",
              data: [28, 48, 40, 19, 86, 27],
              fill: true,
              backgroundColor: "rgba(255, 99, 132, 0.2)",
              borderColor: "rgba(255, 99, 132, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Pending",
              data: [35, 45, 60, 55, 40, 50],
              fill: true,
              backgroundColor: "rgba(255, 205, 86, 0.2)",
              borderColor: "rgba(255, 205, 86, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Canceled",
              data: [10, 20, 30, 40, 50, 60],
              fill: true,
              backgroundColor: "rgba(153, 102, 255, 0.2)",
              borderColor: "rgba(153, 102, 255, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Completed",
              data: [15, 25, 35, 45, 55, 65],
              fill: true,
              backgroundColor: "rgba(54, 162, 235, 0.2)",
              borderColor: "rgba(54, 162, 235, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Confirmed",
              data: [5, 15, 25, 35, 45, 55],
              fill: true,
              backgroundColor: "rgba(255, 159, 64, 0.2)",
              borderColor: "rgba(255, 159, 64, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
          ],
        };
      case "Today":
        return {
          labels: ["Hour 1", "Hour 2", "Hour 3", "Hour 4", "Hour 5", "Hour 6"],
          datasets: [
            {
              label: "Accepted",
              data: [10, 12, 8, 15, 20, 18],
              fill: true,
              backgroundColor: "rgba(75, 192, 192, 0.2)",
              borderColor: "rgba(75, 192, 192, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Declined",
              data: [5, 8, 6, 10, 12, 9],
              fill: true,
              backgroundColor: "rgba(255, 99, 132, 0.2)",
              borderColor: "rgba(255, 99, 132, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Pending",
              data: [3, 4, 5, 6, 4, 5],
              fill: true,
              backgroundColor: "rgba(255, 205, 86, 0.2)",
              borderColor: "rgba(255, 205, 86, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Canceled",
              data: [1, 2, 3, 4, 5, 6],
              fill: true,
              backgroundColor: "rgba(153, 102, 255, 0.2)",
              borderColor: "rgba(153, 102, 255, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Completed",
              data: [2, 3, 4, 5, 6, 7],
              fill: true,
              backgroundColor: "rgba(54, 162, 235, 0.2)",
              borderColor: "rgba(54, 162, 235, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Confirmed",
              data: [1, 2, 3, 4, 5, 6],
              fill: true,
              backgroundColor: "rgba(255, 159, 64, 0.2)",
              borderColor: "rgba(255, 159, 64, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
          ],
        };
      case "1 Week":
        return {
          labels: [
            "Day 1",
            "Day 2",
            "Day 3",
            "Day 4",
            "Day 5",
            "Day 6",
            "Day 7",
          ],
          datasets: [
            {
              label: "Accepted",
              data: [50, 55, 60, 65, 70, 75, 80],
              fill: true,
              backgroundColor: "rgba(75, 192, 192, 0.2)",
              borderColor: "rgba(75, 192, 192, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Declined",
              data: [20, 25, 30, 35, 40, 45, 50],
              fill: true,
              backgroundColor: "rgba(255, 99, 132, 0.2)",
              borderColor: "rgba(255, 99, 132, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Pending",
              data: [15, 18, 20, 22, 25, 28, 30],
              fill: true,
              backgroundColor: "rgba(255, 205, 86, 0.2)",
              borderColor: "rgba(255, 205, 86, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Canceled",
              data: [5, 8, 10, 12, 15, 18, 20],
              fill: true,
              backgroundColor: "rgba(153, 102, 255, 0.2)",
              borderColor: "rgba(153, 102, 255, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Completed",
              data: [8, 10, 12, 15, 18, 20, 22],
              fill: true,
              backgroundColor: "rgba(54, 162, 235, 0.2)",
              borderColor: "rgba(54, 162, 235, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Confirmed",
              data: [5, 6, 7, 8, 9, 10, 12],
              fill: true,
              backgroundColor: "rgba(255, 159, 64, 0.2)",
              borderColor: "rgba(255, 159, 64, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
          ],
        };
      case "1 Month":
        return {
          labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
          datasets: [
            {
              label: "Accepted",
              data: [200, 210, 220, 230],
              fill: true,
              backgroundColor: "rgba(75, 192, 192, 0.2)",
              borderColor: "rgba(75, 192, 192, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Declined",
              data: [80, 85, 90, 95],
              fill: true,
              backgroundColor: "rgba(255, 99, 132, 0.2)",
              borderColor: "rgba(255, 99, 132, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Pending",
              data: [60, 65, 70, 75],
              fill: true,
              backgroundColor: "rgba(255, 205, 86, 0.2)",
              borderColor: "rgba(255, 205, 86, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Canceled",
              data: [20, 25, 30, 35],
              fill: true,
              backgroundColor: "rgba(153, 102, 255, 0.2)",
              borderColor: "rgba(153, 102, 255, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Completed",
              data: [25, 30, 35, 40],
              fill: true,
              backgroundColor: "rgba(54, 162, 235, 0.2)",
              borderColor: "rgba(54, 162, 235, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Confirmed",
              data: [15, 20, 25, 30],
              fill: true,
              backgroundColor: "rgba(255, 159, 64, 0.2)",
              borderColor: "rgba(255, 159, 64, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
          ],
        };
      case "3 Months":
        return {
          labels: ["Month 1", "Month 2", "Month 3"],
          datasets: [
            {
              label: "Accepted",
              data: [600, 650, 700],
              fill: true,
              backgroundColor: "rgba(75, 192, 192, 0.2)",
              borderColor: "rgba(75, 192, 192, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Declined",
              data: [240, 260, 280],
              fill: true,
              backgroundColor: "rgba(255, 99, 132, 0.2)",
              borderColor: "rgba(255, 99, 132, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Pending",
              data: [180, 195, 210],
              fill: true,
              backgroundColor: "rgba(255, 205, 86, 0.2)",
              borderColor: "rgba(255, 205, 86, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Canceled",
              data: [60, 75, 90],
              fill: true,
              backgroundColor: "rgba(153, 102, 255, 0.2)",
              borderColor: "rgba(153, 102, 255, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Completed",
              data: [75, 90, 105],
              fill: true,
              backgroundColor: "rgba(54, 162, 235, 0.2)",
              borderColor: "rgba(54, 162, 235, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Confirmed",
              data: [45, 60, 75],
              fill: true,
              backgroundColor: "rgba(255, 159, 64, 0.2)",
              borderColor: "rgba(255, 159, 64, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
          ],
        };
      case "1 Year":
        return {
          labels: ["Quarter 1", "Quarter 2", "Quarter 3", "Quarter 4"],
          datasets: [
            {
              label: "Accepted",
              data: [2400, 2500, 2600, 2700],
              fill: true,
              backgroundColor: "rgba(75, 192, 192, 0.2)",
              borderColor: "rgba(75, 192, 192, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Declined",
              data: [960, 1000, 1040, 1080],
              fill: true,
              backgroundColor: "rgba(255, 99, 132, 0.2)",
              borderColor: "rgba(255, 99, 132, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Pending",
              data: [720, 750, 780, 810],
              fill: true,
              backgroundColor: "rgba(255, 205, 86, 0.2)",
              borderColor: "rgba(255, 205, 86, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Canceled",
              data: [240, 300, 360, 420],
              fill: true,
              backgroundColor: "rgba(153, 102, 255, 0.2)",
              borderColor: "rgba(153, 102, 255, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Completed",
              data: [300, 360, 420, 480],
              fill: true,
              backgroundColor: "rgba(54, 162, 235, 0.2)",
              borderColor: "rgba(54, 162, 235, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Confirmed",
              data: [180, 240, 300, 360],
              fill: true,
              backgroundColor: "rgba(255, 159, 64, 0.2)",
              borderColor: "rgba(255, 159, 64, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
          ],
        };
      default:
        return {};
    }
  };

  const summaryData = {
    All: {
      all: 11.233,
      online: 223,
      offline: 234,
      accepted: 1368,
      declined: 432,
      pending: 1245,
      canceled: 98,
      completed: 678,
      confirmed: 1230,
    },
    Today: {
      all: 1368,
      online: 111,
      offline: 222,
      accepted: 50,
      declined: 15,
      pending: 40,
      canceled: 5,
      completed: 30,
      confirmed: 45,
    },
    "1 Week": {
      all: 2340,
      online: 123,
      offline: 456,
      accepted: 350,
      declined: 105,
      pending: 280,
      canceled: 35,
      completed: 210,
      confirmed: 315,
    },
    "1 Month": {
      all: 2222,
      online: 789,
      offline: 101,
      accepted: 1400,
      declined: 420,
      pending: 1120,
      canceled: 140,
      completed: 840,
      confirmed: 1260,
    },
    "3 Months": {
      all: 3336,
      online: 198,
      offline: 675,
      accepted: 4200,
      declined: 1260,
      pending: 3360,
      canceled: 420,
      completed: 2520,
      confirmed: 3780,
    },
    "1 Year": {
      all: 7865,
      online: 564,
      offline: 863,
      accepted: 16800,
      declined: 5040,
      pending: 13440,
      canceled: 1680,
      completed: 10080,
      confirmed: 15120,
    },
  };

  useEffect(() => {
    const chartRef = lineChartRef.current?.chartInstance;
    if (chartRef) {
      chartRef.data = lineData;
      chartRef.update();
    }
  }, [lineData]);

  const downloadPDF = () => {
    const doc = new jsPDF() as jsPDFWithAutoTable;
    doc.text("Dashboard Data", 10, 10);
    doc.autoTable({
      head: [["Category", "Value"]],
      body: [
        ["Total Users", data.users],
        ["Total Businesses", data.businesses],
        ["Total Activities", data.activities],
        ["Total Messages", data.contactForms],
        ["Total Countries", data.countries],
        ["Total Cities", data.cities],
        ["Accepted Bookings", data.booking.accepted],
        ["Declined Bookings", data.booking.declined],
        ["Total Profit", data.booking.overall],
      ],
      startY: 20,
      theme: "striped",
      headStyles: { fillColor: [22, 160, 133] },
      alternateRowStyles: { fillColor: [240, 240, 240] },
    });
    doc.save("dashboard_data.pdf");
  };

  const downloadExcel = () => {
    const flatData = [
      { Category: "Total Users", Value: data.users },
      { Category: "Total Businesses", Value: data.businesses },
      { Category: "Total Activities", Value: data.activities },
      { Category: "Total Messages", Value: data.contactForms },
      { Category: "Total Countries", Value: data.countries },
      { Category: "Total Cities", Value: data.cities },
      { Category: "Accepted Bookings", Value: data.booking.accepted },
      { Category: "Declined Bookings", Value: data.booking.declined },
      { Category: "Total Profit", Value: data.booking.totalProfit },
    ];

    const worksheet = XLSX.utils.json_to_sheet(flatData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Dashboard Data");

    const headerStyle = {
      font: { bold: true, color: { rgb: "FFFFFF" } },
      fill: { fgColor: { rgb: "16A085" } },
      border: {
        top: { style: "thin", color: { rgb: "000000" } },
        bottom: { style: "thin", color: { rgb: "000000" } },
      },
      alignment: { horizontal: "center" },
    };

    const cellStyle = {
      border: {
        top: { style: "thin", color: { rgb: "000000" } },
        bottom: { style: "thin", color: { rgb: "000000" } },
        left: { style: "thin", color: { rgb: "000000" } },
        right: { style: "thin", color: { rgb: "000000" } },
      },
      alignment: { horizontal: "center" },
    };

    // Apply header style
    worksheet["A1"].s = headerStyle;
    worksheet["B1"].s = headerStyle;

    // Apply cell styles
    for (let i = 2; i <= flatData.length + 1; i++) {
      worksheet[`A${i}`].s = cellStyle;
      worksheet[`B${i}`].s = cellStyle;
    }

    worksheet["!cols"] = [{ wch: 20 }, { wch: 20 }];

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "dashboard_data.xlsx");
  };

  return (
    <div className="mt-10 w-full">
      <div className="flex justify-between items-center flex-wrap">
        <h1 className="font-bold text-xl">Dashboard</h1>
        <div className="flex items-center space-x-2 flex-wrap">
          <Button onClick={downloadPDF} variant={"pdf"}>
            Download PDF
          </Button>
          <Button onClick={downloadExcel} variant={"csv"}>
            Download Exel
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
        {/* Users Card */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center mr-3">
              <FontAwesomeIcon icon={faUser} className="text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-500">
                {data.users.toLocaleString()}
              </div>
              <div className="text-sm font-semibold text-gray-600">Users</div>
            </div>
          </div>
        </div>

        {/* Businesses Card */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center mr-3">
              <FontAwesomeIcon icon={faBuilding} className="text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-500">
                {data.businesses.toLocaleString()}
              </div>
              <div className="text-sm font-semibold text-gray-600">
                Businesses
              </div>
            </div>
          </div>
        </div>

        {/* Bookings Card */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center mr-3">
              <FontAwesomeIcon icon={faClipboardCheck} className="text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-500">
                {data.booking.accepted.toLocaleString()}
              </div>
              <div className="text-sm font-semibold text-gray-600">
                Bookings
              </div>
            </div>
          </div>
        </div>

        {/* Revenue Card */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center mr-3">
              <FontAwesomeIcon icon={faDollarSign} className="text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-500">
                {data.revenue.toLocaleString()}
              </div>
              <div className="text-sm font-semibold text-gray-600">Revenue</div>
            </div>
          </div>
        </div>
      </div>

      {/* Line Chart Section */}
      <div className="row">
        <div className="col-lg-12">
          <div className="rounded-lg mt-5 shadow-md w-full p-3 h-auto d-flex flex-col md:flex-row">
            {/* Summary Section */}
            <div className="w-full md:w-1/2 lg:w-1/4 p-3 mt=[80px]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-[80px]">
                {/* Summary items */}
                <div className="summary-item mb-4 flex flex-col items-start">
                  <div className="flex items-center">
                    <span className="w-3 h-3 bg-orange-500 rounded-full mr-2"></span>
                    <h5 className="summary-title font-semibold whitespace-nowrap">
                      All Bookings
                    </h5>
                  </div>
                  <p className="summary-value font-bold text-center">
                    {/* {data.booking.overall.toLocaleString()}k */}
                    {summaryData[activeButton].all}k
                  </p>
                </div>

                <div className="summary-item mb-4 flex flex-col items-start">
                  <div className="flex items-center">
                    <span className="w-3 h-3 bg-teal-500 rounded-full mr-2"></span>
                    <h5 className="summary-title font-semibold whitespace-nowrap">
                      Online
                    </h5>
                  </div>
                  <p className="summary-value font-bold text-center">
                    {/* {data.booking.online.toLocaleString()}k */}
                    {summaryData[activeButton].online}k
                  </p>
                </div>

                <div className="summary-item mb-4 flex flex-col items-start">
                  <div className="flex items-center">
                    <span className="w-3 h-3 bg-purple-500 rounded-full mr-2"></span>
                    <h5 className="summary-title font-semibold whitespace-nowrap">
                      Offline
                    </h5>
                  </div>
                  <p className="summary-value font-bold text-center">
                    {/* {data.booking.offline.toLocaleString()}k */}
                    {summaryData[activeButton].offline}k
                  </p>
                </div>

                <div className="summary-item mb-4 flex flex-col items-start">
                  <div className="flex items-center">
                    <span className="w-3 h-3 bg-orange-500 rounded-full mr-2"></span>
                    <h5 className="summary-title font-semibold whitespace-nowrap">
                      Accepted
                    </h5>
                  </div>
                  <p className="summary-value font-bold text-center">
                    {/* {data.booking.accepted.toLocaleString()}k */}
                    {summaryData[activeButton].accepted}k
                  </p>
                </div>

                <div className="summary-item mb-4 flex flex-col items-start">
                  <div className="flex items-center">
                    <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
                    <h5 className="summary-title font-semibold whitespace-nowrap">
                      Declined
                    </h5>
                  </div>
                  <p className="summary-value font-bold text-center">
                    {/* {data.booking.declined.toLocaleString()}k */}
                    {summaryData[activeButton].declined}k
                  </p>
                </div>

                <div className="summary-item mb-4 flex flex-col items-start">
                  <div className="flex items-center">
                    <span className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>
                    <h5 className="summary-title font-semibold whitespace-nowrap">
                      Pending
                    </h5>
                  </div>
                  <p className="summary-value font-bold text-center">
                    {/* {data.booking.pending.toLocaleString()}k */}
                    {summaryData[activeButton].pending}k
                  </p>
                </div>

                <div className="summary-item mb-4 flex flex-col items-start">
                  <div className="flex items-center">
                    <span className="w-3 h-3 bg-gray-500 rounded-full mr-2"></span>
                    <h5 className="summary-title font-semibold whitespace-nowrap">
                      Canceled
                    </h5>
                  </div>
                  <p className="summary-value font-bold text-center">
                    {/* {data.booking.canceled.toLocaleString()}k */}
                    {summaryData[activeButton].canceled}k
                  </p>
                </div>

                <div className="summary-item mb-4 flex flex-col items-start">
                  <div className="flex items-center">
                    <span className="w-3 h-3 bg-teal-500 rounded-full mr-2"></span>
                    <h5 className="summary-title font-semibold whitespace-nowrap">
                      Completed
                    </h5>
                  </div>
                  <p className="summary-value font-bold text-center">
                    {/* {data.booking.completed.toLocaleString()}k */}
                    {summaryData[activeButton].completed}k
                  </p>
                </div>

                <div className="summary-item mb-4 flex flex-col items-start">
                  <div className="flex items-center">
                    <span className="w-3 h-3 bg-pink-500 rounded-full mr-2"></span>
                    <h5 className="summary-title font-semibold whitespace-nowrap">
                      Confirmed
                    </h5>
                  </div>
                  <p className="summary-value font-bold text-center">
                    {/* {data.booking.confirmed.toLocaleString()}k */}
                    {summaryData[activeButton].confirmed}k
                  </p>
                </div>
              </div>
            </div>

            {/* Chart Section */}
            <div className="w-full md:w-1/2 lg:w-3/4 p-3">
              <div className="flex flex-wrap justify-end items-center mb-3">
                {[
                  "All",
                  "Today",
                  "1 Week",
                  "1 Month",
                  "3 Months",
                  "1 Year",
                ].map((period) => (
                  <button
                    key={period}
                    className={`btn ${
                      activeButton === period
                        ? "btn-primary"
                        : "btn-outline-primary"
                    } my-1 mx-1`}
                    onClick={() => handleButtonClick(period)}
                  >
                    {period}
                  </button>
                ))}
              </div>
              <div className="chart-container">
                <div className="w-full h-96 md:h-[550px]">
                  <Line
                    ref={lineChartRef}
                    data={lineData}
                    options={lineOptions}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Bookings */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-3 rounded-lg shadow-md mt-5">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold mb-3">Latest Bookings</h3>
            <Link className="text-blue-500" to={"/"}>
              see All
            </Link>
          </div>
          <ul className="divide-y divide-gray-200">
            {data.latestBookings.map((booking, index) => (
              <li key={index} className="py-3 hover:bg-gray-100 cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-gray-200 mr-3">
                      {/* Profile picture placeholder */}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        {booking.name}
                      </p>
                      <p className="text-xs text-gray-600">{`Booker: ${booking.booker}`}</p>
                      <p className="text-xs text-gray-600">{`Created Date: ${booking.createdDate}`}</p>
                    </div>
                  </div>
                  <div className="text-xs text-green-500 font-semibold">
                    Paid
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Latest Users */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold mb-3">Latest Users</h3>
            <Link className="text-blue-500" to={"/users"}>
              see All
            </Link>
          </div>

          <ul className="divide-y divide-gray-200">
            {data.latestUsers.map((user, index) => (
              <li key={index} className="py-3 hover:bg-gray-100 cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-gray-200 mr-3"></div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        {user.name}
                      </p>
                      <p className="text-xs text-gray-600">{`Email: ${user.email}`}</p>
                      <p className="text-xs text-gray-600">{`Phone: ${user.phoneNumber}`}</p>
                    </div>
                  </div>
                  <div className="text-xs text-green-500 font-semibold">
                    Active
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Latest Businesses */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold mb-3">Latest Businesses</h3>
            <Link className="text-blue-500" to={"/"}>
              see All
            </Link>
          </div>
          <ul className="divide-y divide-gray-200">
            {data.latestBusinesses.map((business, index) => (
              <li key={index} className="py-3 hover:bg-gray-100 cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-gray-200 mr-3">
                      {/* Profile picture placeholder */}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        {business.name}
                      </p>
                      <p className="text-xs text-gray-600">{`Owner: ${business.name}`}</p>
                      <p className="text-xs text-gray-600">{`Created Date: ${business.createdOn}`}</p>
                    </div>
                  </div>
                  <div className="text-xs text-green-500 font-semibold">
                    Verified
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

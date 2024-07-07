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
import { ChartData, ChartOptions } from "chart.js";
import Button from "../components/ui/Button";
import { Data, jsPDFWithAutoTable } from "../interfaces";
import SummaryCards from "../components/dashboardComponents/DashboardSummery";
import DashboardLatestSections from "../components/dashboardComponents/DashboardLatestSections";
import DashboardLineChart from "../components/dashboardComponents/DashboardLineChart";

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
            let label = tooltipItem.dataset.label || "";
            if (label) {
              label += ": ";
            }
            label += Math.round(tooltipItem.parsed.y * 100) / 100;
            return label;
          },
        },
        displayColors: true,
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        titleAlign: "center",
        bodyFont: {
          family: "Arial",
          size: 12,
        },
        bodySpacing: 18,
        bodyAlign: "left",
      },
    },
  };

  const handleButtonClick = (period: string) => {
    setActiveButton(period);
    setLineData(getChartData(period));
  };

  const getChartData = (period: string): ChartData<"line"> => {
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
            {
              label: "Online",
              data: [45, 55, 65, 75, 85, 95],
              fill: true,
              backgroundColor: "rgba(75, 192, 75, 0.2)",
              borderColor: "rgba(75, 192, 75, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Offline",
              data: [35, 45, 55, 65, 75, 85],
              fill: true,
              backgroundColor: "rgba(192, 75, 75, 0.2)",
              borderColor: "rgba(192, 75, 75, 1)",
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
            {
              label: "Online",
              data: [15, 16, 18, 20, 22, 24],
              fill: true,
              backgroundColor: "rgba(75, 192, 75, 0.2)",
              borderColor: "rgba(75, 192, 75, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Offline",
              data: [10, 11, 13, 15, 17, 19],
              fill: true,
              backgroundColor: "rgba(192, 75, 75, 0.2)",
              borderColor: "rgba(192, 75, 75, 1)",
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
              data: [5, 7, 9, 11, 13, 15, 17],
              fill: true,
              backgroundColor: "rgba(153, 102, 255, 0.2)",
              borderColor: "rgba(153, 102, 255, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Completed",
              data: [6, 8, 10, 12, 14, 16, 18],
              fill: true,
              backgroundColor: "rgba(54, 162, 235, 0.2)",
              borderColor: "rgba(54, 162, 235, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Confirmed",
              data: [4, 6, 8, 10, 12, 14, 16],
              fill: true,
              backgroundColor: "rgba(255, 159, 64, 0.2)",
              borderColor: "rgba(255, 159, 64, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Online",
              data: [25, 30, 35, 40, 45, 50, 55],
              fill: true,
              backgroundColor: "rgba(75, 192, 75, 0.2)",
              borderColor: "rgba(75, 192, 75, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Offline",
              data: [20, 25, 30, 35, 40, 45, 50],
              fill: true,
              backgroundColor: "rgba(192, 75, 75, 0.2)",
              borderColor: "rgba(192, 75, 75, 1)",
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
              data: [25, 28, 30, 35],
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
            {
              label: "Online",
              data: [100, 110, 120, 130],
              fill: true,
              backgroundColor: "rgba(75, 192, 75, 0.2)",
              borderColor: "rgba(75, 192, 75, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Offline",
              data: [80, 90, 100, 110],
              fill: true,
              backgroundColor: "rgba(192, 75, 75, 0.2)",
              borderColor: "rgba(192, 75, 75, 1)",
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
              data: [600, 620, 640],
              fill: true,
              backgroundColor: "rgba(75, 192, 192, 0.2)",
              borderColor: "rgba(75, 192, 192, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Declined",
              data: [240, 250, 260],
              fill: true,
              backgroundColor: "rgba(255, 99, 132, 0.2)",
              borderColor: "rgba(255, 99, 132, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Pending",
              data: [180, 190, 200],
              fill: true,
              backgroundColor: "rgba(255, 205, 86, 0.2)",
              borderColor: "rgba(255, 205, 86, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Canceled",
              data: [60, 70, 80],
              fill: true,
              backgroundColor: "rgba(153, 102, 255, 0.2)",
              borderColor: "rgba(153, 102, 255, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Completed",
              data: [75, 80, 85],
              fill: true,
              backgroundColor: "rgba(54, 162, 235, 0.2)",
              borderColor: "rgba(54, 162, 235, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Confirmed",
              data: [45, 50, 55],
              fill: true,
              backgroundColor: "rgba(255, 159, 64, 0.2)",
              borderColor: "rgba(255, 159, 64, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Online",
              data: [300, 320, 340],
              fill: true,
              backgroundColor: "rgba(75, 192, 75, 0.2)",
              borderColor: "rgba(75, 192, 75, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Offline",
              data: [240, 260, 280],
              fill: true,
              backgroundColor: "rgba(192, 75, 75, 0.2)",
              borderColor: "rgba(192, 75, 75, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
          ],
        };
      case "6 Months":
        return {
          labels: [
            "Month 1",
            "Month 2",
            "Month 3",
            "Month 4",
            "Month 5",
            "Month 6",
          ],
          datasets: [
            {
              label: "Accepted",
              data: [300, 310, 320, 330, 340, 350],
              fill: true,
              backgroundColor: "rgba(75, 192, 192, 0.2)",
              borderColor: "rgba(75, 192, 192, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Declined",
              data: [120, 125, 130, 135, 140, 145],
              fill: true,
              backgroundColor: "rgba(255, 99, 132, 0.2)",
              borderColor: "rgba(255, 99, 132, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Pending",
              data: [90, 95, 100, 105, 110, 115],
              fill: true,
              backgroundColor: "rgba(255, 205, 86, 0.2)",
              borderColor: "rgba(255, 205, 86, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Canceled",
              data: [30, 35, 40, 45, 50, 55],
              fill: true,
              backgroundColor: "rgba(153, 102, 255, 0.2)",
              borderColor: "rgba(153, 102, 255, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Completed",
              data: [37, 40, 43, 45, 48, 50],
              fill: true,
              backgroundColor: "rgba(54, 162, 235, 0.2)",
              borderColor: "rgba(54, 162, 235, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Confirmed",
              data: [22, 25, 28, 30, 33, 35],
              fill: true,
              backgroundColor: "rgba(255, 159, 64, 0.2)",
              borderColor: "rgba(255, 159, 64, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Online",
              data: [150, 160, 170, 180, 190, 200],
              fill: true,
              backgroundColor: "rgba(75, 192, 75, 0.2)",
              borderColor: "rgba(75, 192, 75, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Offline",
              data: [120, 130, 140, 150, 160, 170],
              fill: true,
              backgroundColor: "rgba(192, 75, 75, 0.2)",
              borderColor: "rgba(192, 75, 75, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
          ],
        };
      case "1 Year":
        return {
          labels: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ],
          datasets: [
            {
              label: "Accepted",
              data: [
                100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 155,
              ],
              fill: true,
              backgroundColor: "rgba(75, 192, 192, 0.2)",
              borderColor: "rgba(75, 192, 192, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Declined",
              data: [40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95],
              fill: true,
              backgroundColor: "rgba(255, 99, 132, 0.2)",
              borderColor: "rgba(255, 99, 132, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Pending",
              data: [30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85],
              fill: true,
              backgroundColor: "rgba(255, 205, 86, 0.2)",
              borderColor: "rgba(255, 205, 86, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Canceled",
              data: [10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65],
              fill: true,
              backgroundColor: "rgba(153, 102, 255, 0.2)",
              borderColor: "rgba(153, 102, 255, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Completed",
              data: [12, 15, 18, 20, 23, 25, 28, 30, 33, 35, 38, 40],
              fill: true,
              backgroundColor: "rgba(54, 162, 235, 0.2)",
              borderColor: "rgba(54, 162, 235, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Confirmed",
              data: [7, 10, 12, 15, 18, 20, 23, 25, 28, 30, 33, 35],
              fill: true,
              backgroundColor: "rgba(255, 159, 64, 0.2)",
              borderColor: "rgba(255, 159, 64, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Online",
              data: [50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 105],
              fill: true,
              backgroundColor: "rgba(75, 192, 75, 0.2)",
              borderColor: "rgba(75, 192, 75, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
            {
              label: "Offline",
              data: [40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95],
              fill: true,
              backgroundColor: "rgba(192, 75, 75, 0.2)",
              borderColor: "rgba(192, 75, 75, 1)",
              borderWidth: 2,
              tension: 0.4,
              cubicInterpolationMode: "monotone",
            },
          ],
        };
      default:
        return { datasets: [] };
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
            <SummaryCards
              data={data}
              summaryData={summaryData[activeButton]}
              activeButton={activeButton}
            />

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
              <DashboardLineChart
                lineData={lineData}
                lineOptions={lineOptions}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Latest Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-3 rounded-lg shadow-md mt-5">
        <DashboardLatestSections data={data} />
      </div>
    </div>
  );
};

export default Dashboard;

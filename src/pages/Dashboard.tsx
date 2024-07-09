/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from "react";
import { Chart, ChartData, ChartOptions } from "chart.js";
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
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
import Button from "../components/ui/Button";
import SummaryCards from "../components/dashboardComponents/SummaryCards";
import DashboardLatestSections from "../components/dashboardComponents/DashboardLatestSections";
import DashboardLineChart from "../components/dashboardComponents/DashboardLineChart";
import { Data, jsPDFWithAutoTable } from "../interfaces";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faBuilding,
  faClipboardCheck,
  faDollarSign,
} from "@fortawesome/free-solid-svg-icons";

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

interface Activity {
  _id: number;
  localizedName: {
    en: string;
    pl: string;
  };
  labelNamePlural: {
    en: string;
    pl: string;
  };
  labelNameSingular: {
    en: string;
    pl: string;
  };
  logoPictureUrl: string;
}

interface Business {
  _id: number;
  name: string;
  activityId: number;
}

const activitiesData: Activity[] = [
  {
    _id: 1,
    localizedName: { en: "Billiard", pl: "Biliard" },
    labelNamePlural: { en: "Tables", pl: "Stolów" },
    labelNameSingular: { en: "Table", pl: "Stół" },
    logoPictureUrl:
      "https://d3ste2am2g6m6k.cloudfront.net/activities/activity-1719839185200.svg",
  },
  {
    _id: 2,
    localizedName: { en: "Bowling", pl: "Kręgle" },
    labelNamePlural: { en: "Lanes", pl: "Tory" },
    labelNameSingular: { en: "Lane", pl: "Tor" },
    logoPictureUrl:
      "https://d3ste2am2g6m6k.cloudfront.net/activities/activity-1719250525603.svg",
  },
];

const businessesData: Business[] = [
  {
    _id: Math.random(),
    name: "Mr Pro Pop's Billiard & Bowling Club",
    activityId: 1,
  },
  {
    _id: Math.random(),
    name: "Mr Shireff Nady",
    activityId: 2,
  },
];

const initialData = {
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
};

const Dashboard = () => {
  const [data, setData] = useState<Data>(initialData);

  const lineChartRef = useRef<Chart<"line"> | null>(null);

  const [activeButton, setActiveButton] = useState("All");
  const [selectedBusiness, setSelectedBusiness] = useState<string>("All");
  const [selectedActivity, setSelectedActivity] = useState<string>("All");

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
    updateChartData(selectedBusiness, selectedActivity, period);
  };

  const handleBusinessChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSelectedBusiness(event.target.value);
  };

  const handleActivityChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSelectedActivity(event.target.value);
  };

  const updateChartData = (
    business: string,
    activity: string,
    period: string
  ) => {
    const filteredData = getFilteredChartData(business, activity, period);
    setLineData(filteredData);
  };

  const getFilteredChartData = (
    business: string,
    activity: string,
    period: string
  ): ChartData<"line"> => {
    const labels = getLabelsForPeriod(period);
    let datasets = [
      {
        label: "Accepted",
        data: [65, 59, 80, 81, 56, 55],
        fill: true,
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 2,
        tension: 0.4,
        cubicInterpolationMode: "monotone" as const,
      },
      {
        label: "Declined",
        data: [28, 48, 40, 19, 86, 27],
        fill: true,
        backgroundColor: "rgba(255, 99, 132, 0.2)",
        borderColor: "rgba(255, 99, 132, 1)",
        borderWidth: 2,
        tension: 0.4,
        cubicInterpolationMode: "monotone" as const,
      },
      {
        label: "Pending",
        data: [35, 45, 60, 55, 40, 50],
        fill: true,
        backgroundColor: "rgba(255, 205, 86, 0.2)",
        borderColor: "rgba(255, 205, 86, 1)",
        borderWidth: 2,
        tension: 0.4,
        cubicInterpolationMode: "monotone" as const,
      },
      {
        label: "Canceled",
        data: [10, 20, 30, 40, 50, 60],
        fill: true,
        backgroundColor: "rgba(153, 102, 255, 0.2)",
        borderColor: "rgba(153, 102, 255, 1)",
        borderWidth: 2,
        tension: 0.4,
        cubicInterpolationMode: "monotone" as const,
      },
      {
        label: "Completed",
        data: [15, 25, 35, 45, 55, 65],
        fill: true,
        backgroundColor: "rgba(54, 162, 235, 0.2)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 2,
        tension: 0.4,
        cubicInterpolationMode: "monotone" as const,
      },
      {
        label: "Confirmed",
        data: [5, 15, 25, 35, 45, 55],
        fill: true,
        backgroundColor: "rgba(255, 159, 64, 0.2)",
        borderColor: "rgba(255, 159, 64, 1)",
        borderWidth: 2,
        tension: 0.4,
        cubicInterpolationMode: "monotone" as const,
      },
      {
        label: "Online",
        data: [30, 45, 50, 70, 90, 110],
        fill: true,
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 2,
        tension: 0.4,
        cubicInterpolationMode: "monotone" as const,
      },
      {
        label: "Offline",
        data: [50, 70, 60, 80, 100, 120],
        fill: true,
        backgroundColor: "rgba(153, 102, 255, 0.2)",
        borderColor: "rgba(153, 102, 255, 1)",
        borderWidth: 2,
        tension: 0.4,
        cubicInterpolationMode: "monotone" as const,
      },
    ];

    // Apply filtering based on business and activity
    if (business !== "All") {
      datasets = datasets.map((dataset) => ({
        ...dataset,
        data: dataset.data.map((value) => value * 0.8),
      }));
    }

    if (activity !== "All") {
      datasets = datasets.map((dataset) => ({
        ...dataset,
        data: dataset.data.map((value) => value * 0.9),
      }));
    }

    return {
      labels,
      datasets,
    };
  };

  const getLabelsForPeriod = (period: string): string[] => {
    switch (period) {
      case "All":
        return ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
      case "Today":
        return ["Hour 1", "Hour 2", "Hour 3", "Hour 4", "Hour 5", "Hour 6"];
      case "1 Week":
        return ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"];
      case "1 Month":
        return ["Week 1", "Week 2", "Week 3", "Week 4"];
      case "3 Months":
        return ["Month 1", "Month 2", "Month 3"];
      case "6 Months":
        return [
          "Month 1",
          "Month 2",
          "Month 3",
          "Month 4",
          "Month 5",
          "Month 6",
        ];
      case "1 Year":
        return [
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
        ];
      default:
        return [];
    }
  };

  useEffect(() => {
    updateChartData(selectedBusiness, selectedActivity, activeButton);
    console.log("selectedBusiness", selectedBusiness);
    console.log("selectedActivity", selectedActivity);
    console.log("activeButton", activeButton);
  }, [selectedBusiness, selectedActivity, activeButton]);

  useEffect(() => {
    const chartRef = lineChartRef.current;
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

      <div className="flex flex-wrap justify-between items-center mb-3 mt-5">
        <div className="flex space-x-2 w-full flex-wrap md:w-auto">
          <div className="selectbusinessName w-full md:w-auto">
            <label
              htmlFor="business1"
              className="block text-sm font-medium text-gray-700"
            >
              Businesses
            </label>
            <select
              id="business1"
              name="business1"
              onChange={handleBusinessChange}
              className="border border-gray-300 rounded-lg p-2 w-full md:w-auto focus:outline-none focus:ring-2 focus:ring-blue-500 mt-1"
            >
              <option value="All" className="text-gray-700 bg-white">
                All
              </option>
              {businessesData.map((business) => (
                <option
                  key={business._id}
                  value={business._id}
                  className="text-gray-700 bg-white"
                >
                  {business.name}
                </option>
              ))}
            </select>
          </div>
          <div className="selectActivity w-full md:w-auto">
            <label
              htmlFor="activity"
              className="block text-sm font-medium text-gray-700"
            >
              Activities
            </label>
            <select
              id="activity"
              name="activity"
              onChange={handleActivityChange}
              className="border border-gray-300 rounded-lg p-2 w-full md:w-auto focus:outline-none focus:ring-2 focus:ring-blue-500 mt-1"
            >
              <option value="All" className="text-gray-700 bg-white">
                All
              </option>
              {activitiesData.map((activity) => (
                <option
                  key={activity._id}
                  value={activity._id}
                  className="text-gray-700 bg-white"
                >
                  {activity.localizedName.en}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex flex-wrap justify-end items-center w-full md:w-auto mt-3 md:mt-0">
          {["All", "Today", "1 Week", "1 Month", "3 Months", "1 Year"].map(
            (period) => (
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
            )
          )}
        </div>
      </div>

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

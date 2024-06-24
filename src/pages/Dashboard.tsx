import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { jsPDF } from "jspdf";
import "jspdf-autotable";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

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
import Modals from "./../components/ui/ModalsDashboard";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface Data {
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
}

interface jsPDFWithAutoTable extends jsPDF {
  autoTable: (options: any) => void;
}

const Dashboard = () => {
  const [isUsersModalOpen, setIsUsersModalOpen] = useState(false);
  const [isBusinessesModalOpen, setIsBusinessesModalOpen] = useState(false);
  const [isActivitiesModalOpen, setIsActivitiesModalOpen] = useState(false);
  const [isContactFormsModalOpen, setIsContactFormsModalOpen] = useState(false);
  const [isCountriesModalOpen, setIsCountriesModalOpen] = useState(false);
  const [isCitiesModalOpen, setIsCitiesModalOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const data: Data = {
    users: 150,
    businesses: 50,
    activities: 75,
    contactForms: 20,
    countries: 10,
    cities: 50,
    booking: {
      accepted: 120,
      declined: 30,
      totalProfit: "$5000",
    },
  };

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
        ["Total Profit", data.booking.totalProfit],
      ],
      startY: 20,
      theme: "striped",
      headStyles: { fillColor: [22, 160, 133] },
      alternateRowStyles: { fillColor: [240, 240, 240] },
    });
    doc.save("dashboard_data.pdf");
  };

  const downloadExcel = () => {
    // Flatten the data structure for easier handling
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

    // Apply styles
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

    // Adjust column widths
    worksheet["!cols"] = [
      { wch: 20 }, // Width for Category column
      { wch: 20 }, // Width for Value column
    ];

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "dashboard_data.xlsx");
  };

  const chartData = {
    labels: [
      "Users",
      "Businesses",
      "Activities",
      "Contact Forms",
      "Countries",
      "Cities",
      "Accepted Bookings",
      "Declined Bookings",
    ],
    datasets: [
      {
        label: "Count",
        data: [
          data.users,
          data.businesses,
          data.activities,
          data.contactForms,
          data.countries,
          data.cities,
          data.booking.accepted,
          data.booking.declined,
        ],
        backgroundColor: "rgba(75, 192, 192, 0.6)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div>
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded mr-2 hover:bg-blue-700"
            onClick={downloadPDF}
          >
            Download PDF
          </button>
          <button
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-700"
            onClick={downloadExcel}
          >
            Download Excel
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-3 bg-white p-6 rounded-lg shadow-lg">
        <div
          className="bg-white p-6 rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105 overflow-hidden cursor-pointer"
          data-aos="fade-up"
          onClick={() => setIsUsersModalOpen(true)}
        >
          <button className="text-xl font-semibold text-blue-600 hover:text-blue-800">
            Users
          </button>
        </div>
        <div
          className="bg-white p-6 rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105 overflow-hidden cursor-pointer"
          data-aos="fade-up"
          onClick={() => setIsBusinessesModalOpen(true)}
        >
          <button className="text-xl font-semibold text-blue-600 hover:text-blue-800">
            Businesses
          </button>
        </div>
        <div
          className="bg-white p-6 rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105 overflow-hidden cursor-pointer"
          data-aos="fade-up"
          onClick={() => setIsActivitiesModalOpen(true)}
        >
          <button className="text-xl font-semibold text-blue-600 hover:text-blue-800">
            Activities
          </button>
        </div>
        <div
          className="bg-white p-6 rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105 overflow-hidden cursor-pointer"
          data-aos="fade-up"
          onClick={() => setIsContactFormsModalOpen(true)}
        >
          <button className="text-xl font-semibold text-blue-600 hover:text-blue-800">
            Messages of Contact Form
          </button>
        </div>
        <div
          className="bg-white p-6 rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105 overflow-hidden cursor-pointer"
          data-aos="fade-up"
          onClick={() => setIsCountriesModalOpen(true)}
        >
          <button className="text-xl font-semibold text-blue-600 hover:text-blue-800">
            Countries
          </button>
        </div>
        <div
          className="bg-white p-6 rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105 overflow-hidden cursor-pointer"
          data-aos="fade-up"
          onClick={() => setIsCitiesModalOpen(true)}
        >
          <button className="text-xl font-semibold text-blue-600 hover:text-blue-800">
            Cities
          </button>
        </div>
        <div
          className="bg-white p-6 rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105 overflow-hidden cursor-pointer"
          data-aos="fade-up"
          onClick={() => setIsBookingModalOpen(true)}
        >
          <button className="text-xl font-semibold text-blue-600 hover:text-blue-800">
            Booking
          </button>
        </div>
      </div>

      <div className="mb-6 w-full h-[500px]">
        <Bar
          data={chartData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: "top" },
              title: { display: true, text: "Dashboard Data" },
            },
          }}
        />
      </div>
      <Modals
        isUsersModalOpen={isUsersModalOpen}
        setIsUsersModalOpen={setIsUsersModalOpen}
        isBusinessesModalOpen={isBusinessesModalOpen}
        setIsBusinessesModalOpen={setIsBusinessesModalOpen}
        isActivitiesModalOpen={isActivitiesModalOpen}
        setIsActivitiesModalOpen={setIsActivitiesModalOpen}
        isContactFormsModalOpen={isContactFormsModalOpen}
        setIsContactFormsModalOpen={setIsContactFormsModalOpen}
        isCountriesModalOpen={isCountriesModalOpen}
        setIsCountriesModalOpen={setIsCountriesModalOpen}
        isCitiesModalOpen={isCitiesModalOpen}
        setIsCitiesModalOpen={setIsCitiesModalOpen}
        isBookingModalOpen={isBookingModalOpen}
        setIsBookingModalOpen={setIsBookingModalOpen}
        data={data}
      />
    </div>
  );
};

export default Dashboard;

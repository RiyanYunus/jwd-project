import React, { useState } from "react";
// 1. Import komponen dari library react-chartjs-2
import { Bar, Line } from "react-chartjs-2";

// 2. Import modul inti dari Chart.js (Wajib untuk registrasi komponen)
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// 3. Registrasi modul agar bisa digunakan
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Project6 = () => {
  // State untuk toggle jenis grafik (Bar atau Line)
  const [chartType, setChartType] = useState("bar");

  // --- DATA SETUP ---
  const dataPenjualan = {
    // Label Sumbu X (Januari - Juni sesuai soal)
    labels: ["Januari", "Februari", "Maret", "April", "Mei", "Juni"],
    datasets: [
      {
        label: "Penjualan 2024 (Juta Rp)",
        data: [12, 19, 8, 15, 22, 30], // Data Dummy
        backgroundColor: [
          "rgba(54, 162, 235, 0.6)", // Biru transparan
          "rgba(255, 99, 132, 0.6)", // Merah
          "rgba(255, 206, 86, 0.6)", // Kuning
          "rgba(75, 192, 192, 0.6)", // Hijau
          "rgba(153, 102, 255, 0.6)", // Ungu
          "rgba(255, 159, 64, 0.6)", // Orange
        ],
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
        tension: 0.4, // Membuat garis sedikit melengkung (untuk Line Chart)
      },
    ],
  };

  // --- CONFIG SETUP (Opsi Tampilan) ---
  const options = {
    responsive: true,
    maintainAspectRatio: false, // Agar grafik menyesuaikan tinggi container
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Grafik Laporan Penjualan Semester 1",
        font: {
          size: 16,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true, // Sumbu Y mulai dari 0
        ticks: {
          // Menambah 'Jt' di label sumbu Y
          callback: function (value) {
            return "Rp " + value + " Jt";
          },
        },
      },
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Dashboard Penjualan
          </h1>
          <p className="text-gray-500 mt-2">
            Implementasi Library <code>react-chartjs-2</code>
          </p>
        </div>

        {/* Control Panel */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setChartType("bar")}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              chartType === "bar"
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            📊 Grafik Batang
          </button>
          <button
            onClick={() => setChartType("line")}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              chartType === "line"
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            📈 Grafik Garis
          </button>
        </div>

        {/* Chart Container */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="h-[400px] w-full">
            {/* Logic Switch Chart */}
            {chartType === "bar" ? (
              <Bar data={dataPenjualan} options={options} />
            ) : (
              <Line data={dataPenjualan} options={options} />
            )}
          </div>
        </div>

        {/* Summary Cards (Data Tambahan) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white p-4 rounded-lg shadow border-l-4 border-blue-500">
            <h3 className="text-gray-500 text-sm">Total Penjualan</h3>
            <p className="text-2xl font-bold">Rp 106 Jt</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow border-l-4 border-green-500">
            <h3 className="text-gray-500 text-sm">Bulan Terbaik</h3>
            <p className="text-2xl font-bold">Juni</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow border-l-4 border-red-500">
            <h3 className="text-gray-500 text-sm">Target Capaian</h3>
            <p className="text-2xl font-bold">85%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project6;

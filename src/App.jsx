import "./App.css";
import { useState } from "react";

// Import semua file Project dari folder pages
import Project1 from "./pages/Project1";
import Project2 from "./pages/Project2";
import Project4 from "./pages/Project4";
import Project5 from "./pages/Project5";
import Project6 from "./pages/Project6";

function App() {
  // State untuk menentukan project mana yang sedang tampil
  const [activeTab, setActiveTab] = useState("project1");

  // Fungsi untuk merender konten
  const renderContent = () => {
    switch (activeTab) {
      case "project1":
        return <Project1 />;
      case "project2":
        return <Project2 />;
      case "project4":
        return <Project4 />;
      case "project5":
        return <Project5 />;
      case "project6":
        return <Project6 />;
      default:
        return <Project1 />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* --- NAVBAR NAVIGATION --- */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-800 mr-8">
                Tugas Riyan Yunus JWD
              </h1>

              {/* Menu Button Container */}
              <div className="hidden md:flex space-x-2">
                <MenuButton
                  label="Project 1 "
                  isActive={activeTab === "project1"}
                  onClick={() => setActiveTab("project1")}
                />
                <MenuButton
                  label="Project 2 "
                  isActive={activeTab === "project2"}
                  onClick={() => setActiveTab("project2")}
                />
                <MenuButton
                  label="Project 4"
                  isActive={activeTab === "project4"}
                  onClick={() => setActiveTab("project4")}
                />
                <MenuButton
                  label="Project 5"
                  isActive={activeTab === "project5"}
                  onClick={() => setActiveTab("project5")}
                />
                <MenuButton
                  label="Project 6"
                  isActive={activeTab === "project6"}
                  onClick={() => setActiveTab("project6")}
                />
              </div>
            </div>
          </div>

          {/* Mobile Menu (Responsive sederhana) */}
          <div className="md:hidden flex overflow-x-auto pb-3 space-x-2 scrollbar-hide">
            <button
              onClick={() => setActiveTab("project1")}
              className="whitespace-nowrap px-3 py-1 bg-gray-200 rounded text-sm"
            >
              Prj 1
            </button>
            <button
              onClick={() => setActiveTab("project2")}
              className="whitespace-nowrap px-3 py-1 bg-gray-200 rounded text-sm"
            >
              Prj 2
            </button>
            <button
              onClick={() => setActiveTab("project4")}
              className="whitespace-nowrap px-3 py-1 bg-gray-200 rounded text-sm"
            >
              Prj 4
            </button>
            <button
              onClick={() => setActiveTab("project5")}
              className="whitespace-nowrap px-3 py-1 bg-gray-200 rounded text-sm"
            >
              Prj 5
            </button>
            <button
              onClick={() => setActiveTab("project6")}
              className="whitespace-nowrap px-3 py-1 bg-gray-200 rounded text-sm"
            >
              Prj 6
            </button>
          </div>
        </div>
      </nav>

      {/* --- CONTENT AREA --- */}
      <main className="flex-grow p-4">{renderContent()}</main>

      {/* --- FOOTER --- */}
      <footer className="bg-gray-800 text-white text-center py-4 mt-auto">
        <p className="text-sm">TUGAS UKOM JWD RIYAN YUNUS</p>
      </footer>
    </div>
  );
}

// Komponen kecil untuk Tombol agar kodingan lebih rapi
const MenuButton = ({ label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-600 hover:bg-gray-200 hover:text-gray-900"
    }`}
  >
    {label}
  </button>
);

export default App;

import React, { useState } from "react";

const Project5 = () => {
  // --- 1. STATE (INPUT) ---
  // Menyimpan 3 nilai ujian
  const [inputs, setInputs] = useState({
    nilai1: "",
    nilai2: "",
    nilai3: "",
  });

  // Menyimpan hasil perhitungan (Output)
  const [hasil, setHasil] = useState(null);

  // --- 2. LOGIC / PROSES ---

  // Fungsi murni untuk menentukan Predikat (Structured Logic)
  const tentukanPredikat = (rataRata) => {
    if (rataRata >= 85)
      return { grade: "A", ket: "Sangat Baik", color: "text-green-600" };
    if (rataRata >= 75)
      return { grade: "B", ket: "Baik", color: "text-blue-600" };
    if (rataRata >= 60)
      return { grade: "C", ket: "Cukup", color: "text-yellow-600" };
    return { grade: "D", ket: "Kurang", color: "text-red-600" };
  };

  const handleHitung = (e) => {
    e.preventDefault();

    // Konversi string ke number
    const n1 = parseFloat(inputs.nilai1);
    const n2 = parseFloat(inputs.nilai2);
    const n3 = parseFloat(inputs.nilai3);

    // Validasi sederhana
    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
      alert("Harap isi semua nilai dengan angka!");
      return;
    }

    if (n1 < 0 || n1 > 100 || n2 < 0 || n2 > 100 || n3 < 0 || n3 > 100) {
      alert("Nilai harus berada dalam rentang 0 - 100");
      return;
    }

    // Proses Hitung Rata-rata
    const average = (n1 + n2 + n3) / 3;

    // Proses Tentukan Predikat
    const status = tentukanPredikat(average);

    // Simpan ke State Hasil
    setHasil({
      rataRata: average.toFixed(2), // Ambil 2 desimal
      ...status,
    });
  };

  const handleReset = () => {
    setInputs({ nilai1: "", nilai2: "", nilai3: "" });
    setHasil(null);
  };

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  // --- 3. OUTPUT (VIEW) ---
  return (
    <div className="min-h-screen bg-gray-50 p-8 flex justify-center items-start">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
        {/* Header */}
        <div className="bg-purple-600 p-6 text-center">
          <h1 className="text-2xl font-bold text-white">Cek Kelulusan Siswa</h1>
          <p className="text-purple-200 text-sm mt-1">
            Pemrograman Terstruktur (Programer Riyan Yunus)
          </p>
        </div>

        <div className="p-8">
          {/* Form Input */}
          <form onSubmit={handleHitung} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nilai Ujian Matematika
              </label>
              <input
                type="number"
                name="nilai1"
                value={inputs.nilai1}
                onChange={handleChange}
                placeholder="0 - 100"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nilai Ujian Bahasa Inggris
              </label>
              <input
                type="number"
                name="nilai2"
                value={inputs.nilai2}
                onChange={handleChange}
                placeholder="0 - 100"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nilai Ujian Kejuruan
              </label>
              <input
                type="number"
                name="nilai3"
                value={inputs.nilai3}
                onChange={handleChange}
                placeholder="0 - 100"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition font-semibold"
              >
                Hitung Hasil
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="flex-none px-4 py-2 bg-gray-200 text-gray-600 rounded-lg hover:bg-gray-300 transition"
              >
                Reset
              </button>
            </div>
          </form>

          {/* Tampilan Hasil (Conditional Rendering) */}
          {hasil && (
            <div className="mt-8 pt-6 border-t border-dashed border-gray-300">
              <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">
                Hasil Evaluasi
              </h3>

              <table className="w-full text-sm text-left text-gray-600">
                <tbody>
                  <tr className="border-b">
                    <td className="py-2">Rata-rata Nilai</td>
                    <td className="py-2 text-right font-bold text-gray-800">
                      {hasil.rataRata}
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Predikat Grade</td>
                    <td
                      className={`py-2 text-right font-bold ${hasil.color} text-lg`}
                    >
                      {hasil.grade}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2">Keterangan</td>
                    <td className="py-2 text-right font-medium">{hasil.ket}</td>
                  </tr>
                </tbody>
              </table>

              <div
                className={`mt-4 p-3 rounded text-center text-sm font-semibold ${
                  hasil.grade === "D"
                    ? "bg-red-100 text-red-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {hasil.grade === "D"
                  ? "⚠️ PERLU PERBAIKAN"
                  : "✅ LULUS KOMPETENSI"}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Project5;

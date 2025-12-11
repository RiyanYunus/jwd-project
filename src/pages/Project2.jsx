// File: src/InputProduk.js
import React, { useState } from "react";

const InputProduk = () => {
  // STATE: Untuk menyimpan data inputan
  const [formData, setFormData] = useState({
    nama: "",
    kategori: "",
    harga: "",
    stok: "",
  });

  // State untuk menyimpan pesan error
  const [errors, setErrors] = useState({});

  // HANDLE CHANGE: Mengupdate state saat user mengetik
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    // Hilangkan error merah jika user mulai mengetik ulang
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  //  VALIDASI & SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    // Validasi Sederhana
    if (!formData.nama.trim()) newErrors.nama = "Nama produk wajib diisi";
    if (!formData.kategori) newErrors.kategori = "Pilih kategori produk";
    if (!formData.harga) newErrors.harga = "Harga wajib diisi";
    if (!formData.stok) newErrors.stok = "Stok wajib diisi";

    // Jika ada error, set state error
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      // Jika lolos validasi
      alert(
        `Sukses! Data Produk:\nNama: ${formData.nama}\nHarga: ${formData.harga}`
      );
      console.log(formData); // Data siap dikirim ke backend

      // Reset Form (Opsional)
      setFormData({ nama: "", kategori: "", harga: "", stok: "" });
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg p-8 border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Form Input Produk
        </h2>

        <form onSubmit={handleSubmit} noValidate>
          {/* FIELD: NAMA PRODUK */}
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="nama"
            >
              Nama Produk
            </label>
            <input
              type="text"
              id="nama"
              name="nama"
              value={formData.nama}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                errors.nama ? "border-red-500 bg-red-50" : "border-gray-300"
              }`}
              placeholder="Contoh: Laptop Gaming"
            />
            {errors.nama && (
              <p className="text-red-500 text-xs mt-1">{errors.nama}</p>
            )}
          </div>

          {/* FIELD: KATEGORI */}
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="kategori"
            >
              Kategori
            </label>
            <div className="relative">
              <select
                id="kategori"
                name="kategori"
                value={formData.kategori}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${
                  errors.kategori
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300"
                }`}
              >
                <option value="">Pilih Kategori...</option>
                <option value="elektronik">Elektronik</option>
                <option value="fashion">Fashion</option>
                <option value="makanan">Makanan</option>
              </select>
              {/* Panah Dropdown Custom */}
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg
                  className="fill-current h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
            {errors.kategori && (
              <p className="text-red-500 text-xs mt-1">{errors.kategori}</p>
            )}
          </div>

          {/* GRID: HARGA & STOK (Responsif) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {/* Field Harga */}
            <div>
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="harga"
              >
                Harga (Rp)
              </label>
              <input
                type="number"
                id="harga"
                name="harga"
                value={formData.harga}
                onChange={handleChange}
                min="0"
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.harga ? "border-red-500 bg-red-50" : "border-gray-300"
                }`}
                placeholder="0"
              />
              {errors.harga && (
                <p className="text-red-500 text-xs mt-1">{errors.harga}</p>
              )}
            </div>

            {/* Field Stok */}
            <div>
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="stok"
              >
                Stok
              </label>
              <input
                type="number"
                id="stok"
                name="stok"
                value={formData.stok}
                onChange={handleChange}
                min="0"
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.stok ? "border-red-500 bg-red-50" : "border-gray-300"
                }`}
                placeholder="0"
              />
              {errors.stok && (
                <p className="text-red-500 text-xs mt-1">{errors.stok}</p>
              )}
            </div>
          </div>

          {/* BUTTON SUBMIT */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg shadow transition duration-200"
          >
            Simpan Produk
          </button>
        </form>
      </div>
    </div>
  );
};

export default InputProduk;

import React, { useState, useMemo } from "react";

const Project4 = () => {
  // --- STATE MANAGEMENT ---
  const [items, setItems] = useState([]);
  const [formInput, setFormInput] = useState({
    nama: "",
    qty: 1,
    harga: "",
  });

  // --- HELPER FUNCTION (BEST PRACTICE: Format Mata Uang) ---
  const formatRupiah = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  // --- CORE LOGIC (Fungsi Perhitungan Belanja) ---
  // Menggunakan useMemo agar perhitungan tidak dijalankan ulang jika 'items' tidak berubah
  const transactionSummary = useMemo(() => {
    // 1. Hitung Subtotal
    const subtotal = items.reduce(
      (acc, item) => acc + item.qty * item.harga,
      0
    );

    // 2. Cek Logika Diskon (Ketentuan: Diskon 10% jika > 500.000)
    const DISCOUNT_THRESHOLD = 500000;
    const DISCOUNT_RATE = 0.1; // 10%

    let discountAmount = 0;
    if (subtotal > DISCOUNT_THRESHOLD) {
      discountAmount = subtotal * DISCOUNT_RATE;
    }

    // 3. Hitung Total Akhir
    const grandTotal = subtotal - discountAmount;

    return {
      subtotal,
      discountAmount,
      grandTotal,
      isDiscountApplied: discountAmount > 0,
    };
  }, [items]);

  // --- HANDLERS ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormInput({ ...formInput, [name]: value });
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    // Validasi sederhana
    if (!formInput.nama || !formInput.harga)
      return alert("Mohon lengkapi data");

    const newItem = {
      id: Date.now(), // Generate ID unik sederhana
      nama: formInput.nama,
      qty: parseInt(formInput.qty),
      harga: parseFloat(formInput.harga),
    };

    setItems([...items, newItem]);

    // Reset form setelah input
    setFormInput({ nama: "", qty: 1, harga: "" });
  };

  const handleReset = () => {
    setItems([]);
  };

  // --- UI RENDER ---
  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
        {/* Header */}
        <div className="bg-indigo-600 p-6 text-white">
          <h1 className="text-2xl font-bold">Kasir Sederhana</h1>
          <p className="text-indigo-100 text-sm mt-1"></p>
        </div>

        <div className="p-6">
          {/* Form Input Item */}
          <form
            onSubmit={handleAddItem}
            className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6"
          >
            <h3 className="font-semibold text-gray-700 mb-3">Tambah Barang</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="md:col-span-2">
                <input
                  type="text"
                  name="nama"
                  placeholder="Nama Barang"
                  value={formInput.nama}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>
              <div>
                <input
                  type="number"
                  name="qty"
                  placeholder="Qty"
                  min="1"
                  value={formInput.qty}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>
              <div>
                <input
                  type="number"
                  name="harga"
                  placeholder="Harga (Rp)"
                  min="0"
                  value={formInput.harga}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-3 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded transition-colors"
            >
              + Tambah ke Daftar
            </button>
          </form>

          {/* Tabel Daftar Belanja */}
          <div className="mb-6 overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-100 text-gray-800 uppercase font-semibold">
                <tr>
                  <th className="p-3">Nama Barang</th>
                  <th className="p-3 text-center">Qty</th>
                  <th className="p-3 text-right">Harga Satuan</th>
                  <th className="p-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {items.length === 0 ? (
                  <tr>
                    <td
                      colSpan="4"
                      className="p-4 text-center text-gray-400 italic"
                    >
                      Belum ada barang di keranjang.
                    </td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <tr key={item.id}>
                      <td className="p-3 font-medium text-gray-800">
                        {item.nama}
                      </td>
                      <td className="p-3 text-center">{item.qty}</td>
                      <td className="p-3 text-right">
                        {formatRupiah(item.harga)}
                      </td>
                      <td className="p-3 text-right text-gray-800">
                        {formatRupiah(item.qty * item.harga)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Output / Summary Section */}
          <div className="border-t-2 border-dashed border-gray-300 pt-4">
            <div className="flex justify-end">
              <div className="w-full md:w-1/2 space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal:</span>
                  <span className="font-medium">
                    {formatRupiah(transactionSummary.subtotal)}
                  </span>
                </div>

                <div
                  className={`flex justify-between ${
                    transactionSummary.isDiscountApplied
                      ? "text-green-600"
                      : "text-gray-400"
                  }`}
                >
                  <span>Diskon (10%):</span>
                  <span>
                    - {formatRupiah(transactionSummary.discountAmount)}
                  </span>
                </div>

                {/* Info Diskon */}
                {!transactionSummary.isDiscountApplied &&
                  transactionSummary.subtotal > 0 && (
                    <p className="text-xs text-right text-orange-500 italic">
                      *Belanja di atas Rp 500.000 untuk dapat diskon
                    </p>
                  )}

                <div className="border-t border-gray-300 pt-2 flex justify-between items-center text-lg font-bold text-indigo-900">
                  <span>Total Bayar:</span>
                  <span>{formatRupiah(transactionSummary.grandTotal)}</span>
                </div>
              </div>
            </div>
          </div>

          {items.length > 0 && (
            <button
              onClick={handleReset}
              className="mt-6 text-sm text-red-500 hover:text-red-700 underline"
            >
              Reset Transaksi
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Project4;

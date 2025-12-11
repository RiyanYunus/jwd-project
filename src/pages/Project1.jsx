import React, { useState, useEffect } from "react";

const Project1 = () => {
  // STRUKTUR DATA: Array yang berisi Object (Daftar Produk Mentah)
  const initialData = [
    {
      id: 1,
      nama: "Laptop Gaming",
      harga: 15000000,
      stok: 5,
      kategori: "Elektronik",
    },
    {
      id: 2,
      nama: "Mouse Wireless",
      harga: 150000,
      stok: 50,
      kategori: "Aksesoris",
    },
    {
      id: 3,
      nama: "Keyboard Mekanikal",
      harga: 800000,
      stok: 20,
      kategori: "Aksesoris",
    },
    {
      id: 4,
      nama: "Monitor 24 inch",
      harga: 2500000,
      stok: 10,
      kategori: "Elektronik",
    },
    {
      id: 5,
      nama: "Headset Bluetooth",
      harga: 500000,
      stok: 15,
      kategori: "Audio",
    },
  ];

  // State untuk menampung data yang sudah diolah
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({ min: null, max: null });

  // Format Rupiah helper
  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number);
  };

  useEffect(() => {
    // 2. LOGIKA SORTING (Pengurutan)
    // Kita copy array dulu [...initialData] agar data asli tidak termutasi langsung
    const sortedData = [...initialData].sort((a, b) => a.harga - b.harga);

    setProducts(sortedData);

    // 3. LOGIKA MIN & MAX
    if (sortedData.length > 0) {
      setStats({
        min: sortedData[0], // Harga terendah (elemen pertama setelah sort ascending)
        max: sortedData[sortedData.length - 1], // Harga tertinggi (elemen terakhir)
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Struktur Data</h1>
        <p className="text-gray-600 mb-8"> Mengelola Data Produk</p>

        {/* BAGIAN 1: STATISTIK MIN/MAX */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Kartu Harga Terendah */}
          <div className="bg-white p-6 rounded-xl shadow border-l-4 border-red-500">
            <h3 className="text-red-500 text-sm font-semibold uppercase">
              Harga Terendah
            </h3>
            {stats.min && (
              <div className="mt-2">
                <p className="text-2xl font-bold text-gray-800">
                  {formatRupiah(stats.min.harga)}
                </p>
                <p className="text-gray-600">{stats.min.nama}</p>
              </div>
            )}
          </div>

          {/* Kartu Harga Tertinggi */}
          <div className="bg-white p-6 rounded-xl shadow border-l-4 border-green-500">
            <h3 className="text-green-500 text-sm font-semibold uppercase">
              Harga Tertinggi
            </h3>
            {stats.max && (
              <div className="mt-2">
                <p className="text-2xl font-bold text-gray-800">
                  {formatRupiah(stats.max.harga)}
                </p>
                <p className="text-gray-600">{stats.max.nama}</p>
              </div>
            )}
          </div>
        </div>

        {/* BAGIAN 2: TABEL DAFTAR PRODUK (TERURUT) */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="bg-blue-600 px-6 py-4">
            <h2 className="text-white font-bold text-lg">
              Daftar Produk (Urut Harga Termurah)
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-100 text-gray-600 text-sm uppercase leading-normal">
                  <th className="py-3 px-6">Nama Produk</th>
                  <th className="py-3 px-6">Kategori</th>
                  <th className="py-3 px-6 text-center">Stok</th>
                  <th className="py-3 px-6 text-right">Harga</th>
                </tr>
              </thead>
              <tbody className="text-gray-700 text-sm">
                {products.map((item, index) => (
                  <tr
                    key={item.id}
                    className="border-b border-gray-200 hover:bg-gray-50"
                  >
                    <td className="py-3 px-6 font-medium">{item.nama}</td>
                    <td className="py-3 px-6">
                      <span className="bg-blue-100 text-blue-800 py-1 px-3 rounded-full text-xs">
                        {item.kategori}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-center">{item.stok}</td>
                    <td className="py-3 px-6 text-right font-bold text-gray-800">
                      {formatRupiah(item.harga)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project1;

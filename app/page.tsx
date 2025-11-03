"use client";

import Image from "next/image";

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-blue-50 via-white to-blue-100 rounded-3xl shadow-lg p-10">
        <div className="md:w-1/2 space-y-5">
          <h2 className="text-3xl font-semibold text-gray-700">Halo 👋, Saya</h2>
          <h1 className="text-5xl font-extrabold text-blue-700">Rifqy Aris Widiantoro</h1>
          <p className="text-gray-600 leading-relaxed">
            Saya seorang desainer UI/UX dan pengembang web yang berfokus pada
            pengalaman pengguna, estetika, serta performa antarmuka digital.
          </p>
          <div className="space-x-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition-all">
              Unduh CV
            </button>
            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-full hover:bg-blue-50 transition-all">
              Hubungi Saya
            </button>
          </div>
        </div>

        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <div className="bg-blue-200 rounded-3xl p-4">
            <Image
              src="/profile.jpg"
              alt="Foto Profil"
              width={300}
              height={300}
              className="rounded-2xl object-cover"
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-blue-700 mb-6">Riwayat Kerja</h2>
        <p className="text-gray-600 mb-10">
          Berikut adalah beberapa pengalaman kerja saya di bidang desain dan pengembangan antarmuka pengguna.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition-all">
            <div className="text-blue-600 font-semibold mb-2">2019 - 2021</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">UI/UX Designer</h3>
            <p className="text-gray-500 mb-3">Perusahaan ABC</p>
            <p className="text-gray-600">
              Bertanggung jawab merancang tampilan antarmuka aplikasi mobile dan
              website agar lebih menarik dan ramah pengguna.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition-all">
            <div className="text-blue-600 font-semibold mb-2">2021 - 2024</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Frontend Developer</h3>
            <p className="text-gray-500 mb-3">Perusahaan XYZ</p>
            <p className="text-gray-600">
              Mengimplementasikan desain UI ke dalam kode menggunakan React dan
              TailwindCSS, serta memastikan performa website optimal.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

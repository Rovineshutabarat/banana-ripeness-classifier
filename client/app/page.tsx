"use client";

import React, { useState } from "react";
import { AlertCircle, Check, Leaf, Upload } from "lucide-react";

type Result = {
  prediction: string;
  confidence: number;
};

export default function BananaClassifier() {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files[0]) {
      processFile(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files?.[0]) {
      processFile(files[0]);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const src = e.target?.result as string;
      setImage(src);
    };
    reader.readAsDataURL(file);

    classifyBanana(file);
  };

  const classifyBanana = async (file: File) => {
    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("http://localhost:8000/predict", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Gagal memanggil API");
      }

      const data = await res.json();
      console.log(data);
      setResult({
        prediction: data.predicted_label,
        confidence: data.confidence,
      });
    } catch (error) {
      console.error("Classification error:", error);
    } finally {
      setLoading(false);
    }
  };

  const resetClassifier = () => {
    setImage(null);
    setResult(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50">
      <header className="border-b border-amber-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-6 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-amber-900">
                Banana Classifier
              </h1>
              <p className="text-sm text-amber-700">
                Klasifikasi Tingkat Kematangan Pisang dengan KNN
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-amber-950 mb-4 text-balance">
            Tentukan Tingkat Kematangan Pisang Anda
          </h2>
          <p className="text-lg text-amber-700 text-balance">
            Upload foto pisang untuk mengetahui tingkat kematangan pisang anda.
          </p>
        </div>

        {!image ? (
          <div className="mb-12">
            <label
              htmlFor="file-upload"
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`block border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all ${
                isDragging
                  ? "border-yellow-500 bg-yellow-50"
                  : "border-amber-200 hover:border-yellow-400 hover:bg-yellow-50/50"
              }`}
            >
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-100 to-amber-100 flex items-center justify-center">
                  <Upload className="w-8 h-8 text-yellow-600" />
                </div>
                <div>
                  <p className="text-lg font-semibold text-amber-900 mb-1">
                    Drag & Drop atau Klik untuk Upload
                  </p>
                  <p className="text-sm text-amber-600">
                    PNG, JPG, atau WebP (Max 10MB)
                  </p>
                </div>
              </div>
              <input
                id="file-upload"
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </label>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-amber-100">
              <div className="relative w-full aspect-square">
                <img
                  src={image || "/placeholder.svg"}
                  alt="Uploaded banana"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col gap-6">
              {loading ? (
                <div className="bg-white rounded-2xl p-8 border border-amber-100 flex flex-col items-center justify-center gap-4 flex-1">
                  <div className="w-12 h-12 border-4 border-amber-200 border-t-yellow-500 rounded-full animate-spin"></div>
                  <p className="text-amber-700 font-medium">
                    Menganalisis gambar pisang...
                  </p>
                </div>
              ) : result ? (
                <>
                  <div className="bg-white rounded-2xl p-8 border border-amber-100 shadow-lg">
                    <p className="font-bold text-amber-600 mb-2 uppercase tracking-wide">
                      Hasil Klasifikasi
                    </p>
                    <div
                      className={`rounded-xl p-4 mb-4 border-2 ${
                        result.prediction === "Kurang Matang"
                          ? "bg-lime-50 border-lime-200"
                          : result.prediction === "Matang"
                            ? "bg-green-50 border-green-200"
                            : "bg-amber-50 border-amber-200"
                      }  `}
                    >
                      <p
                        className={`text-2xl font-bold mb-1 ${
                          result.prediction === "Kurang Matang"
                            ? "text-lime-700"
                            : result.prediction === "Matang"
                              ? "text-green-700"
                              : "text-amber-700"
                        }    `}
                      >
                        {result.prediction}
                      </p>

                      <p
                        className={`text-sm font-medium ${
                          result.prediction === "Kurang Matang"
                            ? "text-lime-600"
                            : result.prediction === "Matang"
                              ? "text-green-600"
                              : "text-amber-600"
                        }`}
                      >
                        {result.prediction === "Kurang Matang"
                          ? "✓ Kulit pisang masih didominasi warna hijau"
                          : result.prediction === "Matang"
                            ? "✓ Warna kuning merata — kondisi terbaik"
                            : "⚠ Warna kecoklatan dan muncul bercak gelap"}
                      </p>
                    </div>

                    {/*<div className="bg-amber-50 rounded-lg p-4 border border-amber-200">*/}
                    {/*  <p className="font-bold text-amber-600 mb-1 uppercase tracking-wide">*/}
                    {/*    AKURASI MODEL*/}
                    {/*  </p>*/}
                    {/*  <div className="flex items-center gap-3">*/}
                    {/*    <div className="flex-1 bg-amber-200 rounded-full h-3 overflow-hidden">*/}
                    {/*      <div*/}
                    {/*        className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600 transition-all duration-500"*/}
                    {/*        style={{ width: `${result.confidence * 100}%` }}*/}
                    {/*      ></div>*/}
                    {/*    </div>*/}
                    {/*    <span className="text-lg font-bold text-amber-900 min-w-fit">*/}
                    {/*      {result.confidence * 100}%*/}
                    {/*    </span>*/}
                    {/*  </div>*/}
                    {/*</div>*/}
                  </div>

                  <button
                    onClick={resetClassifier}
                    className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white font-semibold rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition-all shadow-lg"
                  >
                    Analisis Pisang Lain
                  </button>
                </>
              ) : null}
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="rounded-2xl p-4 border border-lime-300 bg-white shadow hover:shadow-lg transition">
            <div className="flex items-start gap-4">
              <Check className="w-10 h-10 text-lime-700" />
              <div>
                <h3 className="font-semibold text-lime-900">Pisang Mentah</h3>
                <p className="text-xs text-lime-700">
                  Kulit berwarna hijau kekuningan, tekstur masih keras, tanpa
                  bercak coklat.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl p-4 border border-green-300 bg-white shadow hover:shadow-lg transition">
            <div className="flex items-start gap-4">
              <Check className="w-10 h-10 text-green-700" />
              <div>
                <h3 className="font-semibold text-green-900">Pisang Matang</h3>
                <p className="text-xs text-green-700">
                  Kulit kuning merata, aroma manis, dan tekstur lembut tanpa
                  banyak bercak.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl p-4 border border-amber-300 bg-white shadow hover:shadow-lg transition">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-10 h-10 text-amber-700" />
              <div>
                <h3 className="font-semibold text-amber-900">
                  Pisang Terlalu Matang
                </h3>
                <p className="text-xs text-amber-700">
                  Kulit kecoklatan, muncul bercak gelap, dan tekstur cenderung
                  lembek.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-amber-100 bg-amber-950/5 mt-12 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-amber-700 text-sm">© 2025 Banana Classifier.</p>
        </div>
      </footer>
    </main>
  );
}

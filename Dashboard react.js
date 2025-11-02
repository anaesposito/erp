import React from "react";
import { motion } from "framer-motion";

export default function DashboardIOS() {
  return (
    <div className="bg-gradient-to-tr from-indigo-500 to-purple-700 min-h-screen relative overflow-x-hidden font-inter">
      {/* Background light blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <div className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            🏪 Mi Negocio
          </div>
          <div className="flex items-center gap-3 px-4 py-2 bg-white/70 backdrop-blur-md rounded-full text-gray-700 text-sm">
            <span>📅</span>
            <span className="hidden sm:inline">Jueves, 12 de Enero 2025</span>
            <span className="text-gray-400">•</span>
            <span>14:32</span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-6 py-8 relative z-10 space-y-6">
        <motion.div
          className="bg-white/80 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          <div className="text-6xl">😊</div>
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              Tu negocio está andando genial
            </h1>
            <p className="text-gray-600">
              Vas cumpliendo el objetivo y la caja está en positivo
            </p>
          </div>
          <span className="px-4 py-2 bg-green-100 text-green-600 font-semibold rounded-full text-sm">
            ↑ 15% mejor que ayer
          </span>
        </motion.div>

        {/* Widget: Caja del día */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/80 backdrop-blur-xl border border-white/20 rounded-2xl p-5 shadow-md"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-gradient-to-tr from-blue-500 to-purple-500 text-white rounded-lg flex items-center justify-center text-sm">
                💰
              </div>
              <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Caja del día
              </span>
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-600 rounded-full text-xs font-semibold">
              ↑ 8%
            </span>
          </div>
          <div className="text-4xl font-bold text-gray-900 mb-1">$52,340</div>
          <p className="text-gray-500 text-sm mb-3">
            Superaste el promedio de un jueves 🎉
          </p>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse" style={{ width: "80%" }}></div>
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>Inicio del día</span>
            <span>Ahora</span>
          </div>
        </motion.div>
      </main>

      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 90 }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 text-white text-2xl shadow-2xl flex items-center justify-center"
      >
        +
      </motion.button>
    </div>
  );
}

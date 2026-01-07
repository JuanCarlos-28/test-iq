import { motion } from 'framer-motion';
import {
  Search,
  PlusCircle,
  MessageCircle,
  ShieldCheck,
  Car,
} from 'lucide-react';
import type React from 'react';

export const ComoFuncionaPage = (): React.JSX.Element => {
  return (
    <div className="w-full min-h-screen bg-gray-50 text-gray-900">
      {/* =========================
          HERO
      ========================== */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-5xl font-bold mb-6"
          >
            ¿Cómo funciona <span className="text-blue-600">AutoMarket</span>?
          </motion.h1>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprar o vender un auto usado nunca había sido tan claro. Sin
            intermediarios, sin spam y con información real.
          </p>
        </div>
      </section>

      {/* =========================
          PASOS
      ========================== */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Paso 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-sm text-center"
          >
            <Search size={48} className="mx-auto mb-6 text-blue-600" />
            <h3 className="text-xl font-bold mb-3">1. Busca autos</h3>
            <p className="text-gray-600">
              Explora autos usados cerca de ti usando filtros por marca, precio,
              ciudad y características.
            </p>
          </motion.div>

          {/* Paso 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-8 shadow-sm text-center"
          >
            <Car size={48} className="mx-auto mb-6 text-blue-600" />
            <h3 className="text-xl font-bold mb-3">2. Revisa el detalle</h3>
            <p className="text-gray-600">
              Cada publicación incluye fotos reales, descripción, datos técnicos
              y la información del vendedor.
            </p>
          </motion.div>

          {/* Paso 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-8 shadow-sm text-center"
          >
            <MessageCircle size={48} className="mx-auto mb-6 text-blue-600" />
            <h3 className="text-xl font-bold mb-3">3. Contacta directo</h3>
            <p className="text-gray-600">
              Habla directamente con el vendedor por WhatsApp o llamada, sin
              comisiones ni intermediarios.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =========================
          SI QUIERES VENDER
      ========================== */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">
              ¿Quieres vender tu auto?
            </h2>

            <p className="text-gray-600 mb-6">
              Publicar es fácil y rápido. Solo pedimos información real para
              mantener la confianza en la comunidad.
            </p>

            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center gap-3">
                <PlusCircle className="text-blue-600" />
                Publica gratis tu auto
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck className="text-blue-600" />
                Datos claros y fotos obligatorias
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="text-blue-600" />
                Contacto directo con compradores
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-3xl h-[280px] flex items-center justify-center"
          >
            <PlusCircle size={96} className="text-blue-600 opacity-80" />
          </motion.div>
        </div>
      </section>

      {/* =========================
          CTA FINAL
      ========================== */}
      <section className="py-24 px-6 bg-blue-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">
          Transparencia antes que todo
        </h2>

        <p className="mb-8 text-blue-100 max-w-2xl mx-auto">
          AutoMarket es una plataforma comunitaria. No compramos autos, no
          intermediamos, solo conectamos personas reales.
        </p>
      </section>
    </div>
  );
};

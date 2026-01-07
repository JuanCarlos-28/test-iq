import { motion } from 'framer-motion';
import { Search, Car, ShieldCheck, MapPin, PlusCircle } from 'lucide-react';
import type React from 'react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { autosAPI } from '../services/autos.services';
import { IAuto } from '../interfaces/autos.interfaces';

export const HomePage = (): React.JSX.Element => {
  const navigate = useNavigate();
  const [autos, setAutos] = useState<IAuto[]>([]);

  useEffect(() => {
    const fetchAutos = async () => {
      try {
        // setLoading(true);
        const data = await autosAPI.getFiltered({ sn_Limitar: 1 });
        if (data.success && data.body) {
          setAutos(data.body);
        }
      } catch (error) {
        console.error('Error al cargar autos:', error);
      } finally {
        // setLoading(false);
      }
    };

    fetchAutos();
  }, []);

  return (
    <div className="w-full min-h-screen bg-gray-50 text-gray-900">
      {/* =========================
          HERO
      ========================== */}
      <section className="relative bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Compra y vende autos usados <br />
              <span className="text-blue-600">de forma clara y confiable</span>
            </h1>

            <p className="text-lg text-gray-600 mb-8 max-w-xl">
              Un marketplace comunitario enfocado exclusivamente en vehículos de
              segunda mano. Sin intermediarios, sin ruido, sin fraudes.
            </p>

            <div className="flex gap-4">
              <button
                onClick={() => navigate('/autos')}
                className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition"
              >
                <Search size={18} />
                Buscar autos
              </button>

              <button
                onClick={() => navigate('/publicar')}
                className="flex items-center gap-2 border border-gray-300 px-6 py-3 rounded-xl font-medium hover:bg-gray-100 transition"
              >
                <PlusCircle size={18} />
                Publicar mi auto
              </button>
            </div>
          </motion.div>

          {/* Ilustración / Imagen */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="hidden lg:block"
          >
            <div className="w-full h-[320px] bg-gradient-to-br from-blue-100 to-blue-50 rounded-3xl flex items-center justify-center">
              <Car size={120} className="text-blue-600 opacity-70" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================
          BUSCADOR RÁPIDO
      ========================== */}
      <section className="relative -mt-12 px-6">
        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Marca o modelo"
            className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            placeholder="Precio máximo"
            className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="text"
            placeholder="Ciudad"
            className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button className="bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition">
            Buscar
          </button>
        </div>
      </section>

      {/* =========================
          AUTOS RECIENTES
      ========================== */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-10">
            Autos publicados recientemente
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {autos.map((item) => (
              <motion.div
                key={item.id_Auto}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer"
              >
                {/* Imagen */}
                <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                  <img
                    src={item.de_FotoPrincipal || ''}
                    alt={
                      item.de_Marca + ' ' + item.de_Modelo + ' ' + item.nu_Anio
                    }
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    loading="lazy"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        'https://media.istockphoto.com/id/1396814518/es/vector/imagen-pr%C3%B3ximamente-sin-foto-sin-imagen-en-miniatura-disponible-ilustraci%C3%B3n-vectorial.jpg?s=612x612&w=0&k=20&c=aA0kj2K7ir8xAey-SaPc44r5f-MATKGN0X0ybu_A774=';
                    }}
                  />
                </div>

                <div className="p-4">
                  <p className="text-xl font-bold text-blue-600 mb-1">
                    ${item.im_Precio.toLocaleString()}
                  </p>

                  <p className="font-medium">
                    {item.de_Marca} {item.de_Modelo} {item.nu_Anio}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                    <MapPin size={14} />
                    {item.de_Ciudad}, {item.de_Estado}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          BENEFICIOS
      ========================== */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div>
            <ShieldCheck className="mx-auto mb-4 text-blue-600" size={40} />
            <h3 className="font-bold text-lg mb-2">
              Publicaciones más confiables
            </h3>
            <p className="text-gray-600">
              Anuncios claros, con información real y fotos obligatorias.
            </p>
          </div>

          <div>
            <Car className="mx-auto mb-4 text-blue-600" size={40} />
            <h3 className="font-bold text-lg mb-2">Solo autos</h3>
            <p className="text-gray-600">
              Nada de spam, nada de productos que no tienen que ver.
            </p>
          </div>

          <div>
            <MapPin className="mx-auto mb-4 text-blue-600" size={40} />
            <h3 className="font-bold text-lg mb-2">Enfoque local</h3>
            <p className="text-gray-600">
              Encuentra autos cerca de ti, sin perder tiempo.
            </p>
          </div>
        </div>
      </section>

      {/* =========================
          CTA FINAL
      ========================== */}
      <section className="py-24 px-6 bg-blue-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">¿Listo para vender tu auto?</h2>

        <p className="mb-8 text-blue-100">
          Publica gratis y llega a personas realmente interesadas.
        </p>

        <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition">
          Publicar mi auto
        </button>
      </section>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, MapPin, SlidersHorizontal, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { IAuto } from '../interfaces/autos.interfaces';
import { autosAPI } from '../services/autos.services';

export const ListadoAutosPage = (): React.JSX.Element => {
  const [showFilters, setShowFilters] = useState(false);
  const [autos, setAutos] = useState<IAuto[]>([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchAutos = async () => {
      try {
        setLoading(true);
        const data = await autosAPI.getFiltered({});
        await new Promise((resolve) => setTimeout(resolve, 1000)); // Simular retardo
        if (data.success && data.body) {
          setAutos(data.body);
        }
      } catch (error) {
        console.error('Error al cargar autos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAutos();
  }, []);

  if (loading) {
    return <p className="text-center py-20">Cargando autos...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* =========================
          HEADER
      ========================== */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold">Autos disponibles</h1>
          <p className="text-gray-600 mt-1">
            Encuentra autos usados cerca de ti
          </p>
        </div>
      </div>

      {/* =========================
          CONTENIDO
      ========================== */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
        {/* =========================
            FILTROS DESKTOP
        ========================== */}
        <aside className="hidden lg:block bg-white rounded-2xl p-6 shadow-sm h-fit sticky top-24">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <Filter size={18} />
            Filtros
          </h3>

          <div className="space-y-4">
            <input
              placeholder="Marca o modelo"
              className="w-full border rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              placeholder="Ciudad"
              className="w-full border rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Precio mín"
                className="w-1/2 border rounded-xl px-4 py-2"
              />
              <input
                type="number"
                placeholder="Precio máx"
                className="w-1/2 border rounded-xl px-4 py-2"
              />
            </div>

            <select className="w-full border rounded-xl px-4 py-2">
              <option>Transmisión</option>
              <option>Manual</option>
              <option>Automática</option>
            </select>

            <button className="w-full bg-blue-600 text-white py-2 rounded-xl font-semibold hover:bg-blue-700 transition">
              Aplicar filtros
            </button>
          </div>
        </aside>

        {/* =========================
            LISTADO
        ========================== */}
        <div>
          {/* Botón filtros móvil */}
          <div className="flex justify-between items-center mb-6 lg:hidden">
            <p className="text-gray-600">{autos.length} resultados</p>

            <button
              onClick={() => setShowFilters(true)}
              className="flex items-center gap-2 px-4 py-2 border rounded-xl bg-white"
            >
              <SlidersHorizontal size={18} />
              Filtros
            </button>
          </div>

          {/* Grid autos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {autos.map((auto) => (
              <motion.div
                key={auto.id_Auto}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl shadow-sm overflow-hidden border"
                onClick={() => navigate(`/autos/${auto.id_Auto}`)}
              >
                {/* Imagen */}
                <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                  <img
                    src={auto.de_FotoPrincipal || ''}
                    alt={
                      auto.de_Marca + ' ' + auto.de_Modelo + ' ' + auto.nu_Anio
                    }
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    loading="lazy"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        'https://media.istockphoto.com/id/1396814518/es/vector/imagen-pr%C3%B3ximamente-sin-foto-sin-imagen-en-miniatura-disponible-ilustraci%C3%B3n-vectorial.jpg?s=612x612&w=0&k=20&c=aA0kj2K7ir8xAey-SaPc44r5f-MATKGN0X0ybu_A774=';
                    }}
                  />
                </div>

                {/* Info */}
                <div className="p-4">
                  <p className="text-2xl font-extrabold text-blue-600">
                    ${auto.im_Precio.toLocaleString()}
                  </p>

                  <p className="font-medium mt-1">
                    {auto.de_Marca + ' ' + auto.de_Modelo + ' ' + auto.nu_Anio}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    {auto.nu_Kilometraje.toLocaleString()} km
                  </p>

                  <div className="flex items-center gap-1 text-sm text-gray-500 mt-2">
                    <MapPin size={14} />
                    {auto.de_Ciudad + ', ' + auto.de_Estado}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* =========================
          FILTROS MÓVIL (SIDEBAR)
      ========================== */}
      <AnimatePresence>
        {showFilters && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilters(false)}
              className="fixed inset-0 bg-black/40 z-40"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 right-0 w-80 max-w-full h-full bg-white z-50 shadow-xl p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg">Filtros</h3>
                <button onClick={() => setShowFilters(false)}>
                  <X />
                </button>
              </div>

              <div className="space-y-4">
                <input
                  placeholder="Marca o modelo"
                  className="w-full border rounded-xl px-4 py-2"
                />
                <input
                  placeholder="Ciudad"
                  className="w-full border rounded-xl px-4 py-2"
                />
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Precio mín"
                    className="w-1/2 border rounded-xl px-4 py-2"
                  />
                  <input
                    type="number"
                    placeholder="Precio máx"
                    className="w-1/2 border rounded-xl px-4 py-2"
                  />
                </div>

                <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold">
                  Aplicar filtros
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

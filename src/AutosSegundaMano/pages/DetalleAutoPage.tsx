import { motion } from 'framer-motion';
import {
  MapPin,
  Gauge,
  Calendar,
  Fuel,
  Settings,
  Phone,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { IAutoDetalle } from '../interfaces/autos.interfaces';
import { autosAPI } from '../services/autos.services';

export const DetalleAutoPage = (): React.JSX.Element => {
  const { id } = useParams();
  const [auto, setAuto] = useState<IAutoDetalle | null>(null);
  const [loading, setLoading] = useState(true);
  const [fotoActiva, setFotoActiva] = useState(0);

  useEffect(() => {
    const fetchAuto = async () => {
      try {
        setLoading(true);
        const data = await autosAPI.getById(Number(id));
        if (data.success && data.body) {
          setAuto(data.body);
        }
      } catch (error) {
        console.error('Error al cargar auto:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAuto();
  }, [id]);

  if (loading) {
    return <p className="text-center py-20">Cargando auto...</p>;
  }

  if (!auto) {
    return <p className="text-center py-20">Auto no encontrado</p>;
  }

  const titulo = `${auto.de_Marca} ${auto.de_Modelo} ${auto.nu_Anio}`;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* =========================
            GALERÍA
        ========================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="relative h-[360px] rounded-2xl overflow-hidden bg-gray-100">
            <img
              src={
                auto.fotos[fotoActiva] || 'https://via.placeholder.com/800x600'
              }
              alt={titulo}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </div>

          <div className="grid grid-cols-4 gap-3">
            {auto.fotos.map((foto, index) => (
              <button
                key={index}
                onClick={() => setFotoActiva(index)}
                className={`h-20 rounded-xl overflow-hidden border ${
                  fotoActiva === index
                    ? 'border-blue-600'
                    : 'border-transparent'
                }`}
              >
                <img
                  src={foto}
                  alt={`Foto ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </motion.div>

        {/* =========================
            INFO PRINCIPAL
        ========================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-sm"
        >
          <h1 className="text-3xl font-bold mb-2">{titulo}</h1>

          <div className="flex items-center gap-2 text-gray-500 mb-4">
            <MapPin size={16} />
            {auto.de_Ciudad}, {auto.de_Estado}
          </div>

          <p className="text-4xl font-extrabold text-blue-600 mb-6">
            ${auto.im_Precio.toLocaleString()}
          </p>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-2 text-gray-700">
              <Gauge size={18} />
              {auto.nu_Kilometraje.toLocaleString()} km
            </div>

            <div className="flex items-center gap-2 text-gray-700">
              <Calendar size={18} />
              {auto.nu_Anio}
            </div>

            <div className="flex items-center gap-2 text-gray-700">
              <Settings size={18} />
              {auto.de_Transmision}
            </div>

            <div className="flex items-center gap-2 text-gray-700">
              <Fuel size={18} />
              {auto.de_Combustible}
            </div>
          </div>

          {/* CTA */}
          <div className="space-y-3">
            <a
              href={`https://wa.me/52${auto.vendedor.de_Telefono}`}
              target="_blank"
              className="flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition"
            >
              <MessageCircle />
              Contactar por WhatsApp
            </a>

            <button className="flex items-center justify-center gap-2 border py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
              <Phone />
              Llamar
            </button>
          </div>
        </motion.div>
      </div>

      {/* =========================
          DESCRIPCIÓN + VENDEDOR
      ========================== */}
      <div className="max-w-7xl mx-auto px-6 pb-20 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-bold mb-4">Descripción</h3>
          <p className="text-gray-700 leading-relaxed">
            {auto.de_Descripcion || 'Sin descripción'}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-bold mb-4">Vendedor</h3>

          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              {auto.vendedor.de_Nombre[0]}
            </div>

            <div>
              <p className="font-semibold">{auto.vendedor.de_Nombre}</p>
              {auto.vendedor.sn_Verificado === 1 && (
                <div className="flex items-center gap-1 text-green-600 text-sm">
                  <ShieldCheck size={14} />
                  Vendedor verificado
                </div>
              )}
            </div>
          </div>

          <p className="text-sm text-gray-600">
            Autos publicados: {auto.vendedor.nu_AutosPublicados}
          </p>
        </div>
      </div>
    </div>
  );
};

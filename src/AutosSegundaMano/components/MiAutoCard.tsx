import { motion } from 'framer-motion';
import { Eye, Edit, Power, CheckCircle } from 'lucide-react';

interface MiAutoCardProps {
  titulo: string;
  precio: number;
  ciudad: string;
  estado: string;
  imagen: string;
  vistas: number;
  estatus: string;
  onEdit: () => void;
  onToggle: () => void;
}

export const MiAutoCard = ({
  titulo,
  precio,
  ciudad,
  estado,
  imagen,
  vistas,
  estatus,
  onEdit,
  onToggle,
}: MiAutoCardProps) => {
  const isActivo = estatus === 'Activo';

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="
        bg-white border border-gray-200 rounded-2xl
        overflow-hidden
        shadow-sm hover:shadow-md
        transition-all
      "
    >
      {/* Imagen */}
      <div className="relative h-40 bg-gray-100">
        <img src={imagen} alt={titulo} className="w-full h-full object-cover" />

        {/* Estado */}
        <div
          className={`
            absolute top-3 left-3
            px-3 py-1 rounded-full text-xs font-semibold
            ${
              isActivo
                ? 'bg-green-100 text-green-700'
                : 'bg-gray-200 text-gray-600'
            }
          `}
        >
          {isActivo ? 'Activo' : 'Inactivo'}
        </div>
      </div>

      {/* Contenido */}
      <div className="p-4 space-y-3">
        {/* Título */}
        <div>
          <h3 className="font-semibold text-gray-900 line-clamp-1">{titulo}</h3>
          <p className="text-sm text-gray-500">
            {ciudad}, {estado}
          </p>
        </div>

        {/* Precio */}
        <p className="text-lg font-bold text-blue-600">
          ${precio.toLocaleString()}
        </p>

        {/* Métricas */}
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Eye size={16} />
            {vistas} vistas
          </div>

          {isActivo && (
            <div className="flex items-center gap-1 text-green-600">
              <CheckCircle size={16} />
              Publicado
            </div>
          )}
        </div>

        {/* Acciones */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={onEdit}
            className="
              flex-1 flex items-center justify-center gap-2
              border border-gray-300
              py-2 rounded-xl text-sm font-medium
              hover:bg-gray-50 transition
            "
          >
            <Edit size={16} />
            Editar
          </button>

          <button
            onClick={onToggle}
            className="
              flex-1 flex items-center justify-center gap-2
              border border-gray-300
              py-2 rounded-xl text-sm font-medium
              hover:bg-gray-50 transition
            "
          >
            <Power size={16} />
            {isActivo ? 'Desactivar' : 'Reactivar'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

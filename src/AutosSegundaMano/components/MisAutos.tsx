import { PlusCircle, Car } from 'lucide-react';
import { MiAutoCard } from './MiAutoCard';
import type { IAuto } from '../interfaces/autos.interfaces';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { autosAPI } from '../services/autos.services';
import { useUI } from '../hooks/useUI';

interface MisAutosProps {
  autos: IAuto[];
  setAutos: React.Dispatch<React.SetStateAction<IAuto[]>>;
}

export const MisAutos = ({
  autos,
  setAutos,
}: MisAutosProps): React.JSX.Element => {
  const navigate = useNavigate();
  const { showToast, showWaitScreen, closeWaitScreen } = useUI();

  const toggleEstatus = async (auto: IAuto) => {
    const nuevoEstado = auto.sn_Activo ? 0 : 1;

    showWaitScreen('Actualizando estatus...');
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // 🔄 Optimistic UI
    setAutos((prev) =>
      prev.map((a) =>
        a.id_Auto === auto.id_Auto ? { ...a, sn_Activo: nuevoEstado } : a
      )
    );

    try {
      const res = await autosAPI.updateEstatusAutos({
        id_Auto: auto.id_Auto,
        sn_Activo: nuevoEstado,
      });

      if (!res.success) {
        throw new Error(res.message);
      }

      showToast(
        nuevoEstado ? 'Auto activado' : 'Auto desactivado',
        'success',
        'top-right',
        2000
      );
    } catch (error) {
      // ❌ rollback
      setAutos((prev) =>
        prev.map((a) => (a.id_Auto === auto.id_Auto ? auto : a))
      );

      showToast(
        'No se pudo actualizar el estatus del auto',
        'error',
        'top-right',
        3000
      );
    } finally {
      closeWaitScreen();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-gray-500">
          Aquí puedes administrar tus autos publicados.
        </p>

        <button
          className="
            hidden sm:flex items-center gap-2
            px-4 py-2 rounded-xl
            bg-blue-600 text-white font-semibold
            hover:bg-blue-700 transition
          "
          onClick={() => navigate('/publicar')}
        >
          <PlusCircle size={18} />
          Publicar auto
        </button>
      </div>

      {autos.length === 0 ? (
        <div
          className="
          flex flex-col items-center justify-center
          border border-dashed rounded-2xl
          py-16 text-center
        "
        >
          <div className="mb-4 p-4 rounded-full bg-blue-50 text-blue-600">
            <Car size={32} />
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            Aún no tienes autos publicados
          </h3>

          <p className="text-gray-500 mb-6 max-w-sm">
            Publica tu primer auto y comienza a recibir interesados.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {autos.map((auto) => (
            <MiAutoCard
              key={auto.id_Auto}
              titulo={`${auto.de_Marca} ${auto.de_Modelo} ${auto.nu_Anio}`}
              precio={auto.im_Precio}
              ciudad={auto.de_Ciudad}
              estado={auto.de_Estado}
              imagen={auto.de_FotoPrincipal || ''}
              vistas={auto.nu_Vistas}
              estatus={auto.sn_Activo ? 'Activo' : 'Inactivo'}
              onEdit={() => navigate(`/publicar/${auto.id_Auto}`)}
              onToggle={() => toggleEstatus(auto)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

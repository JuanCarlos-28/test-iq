import React from 'react';
import {
  MapPin,
  Gauge,
  Calendar,
  Fuel,
  Settings,
  CheckCircle,
} from 'lucide-react';
import { IPublicarAutoForm } from '../interfaces/autos.interfaces';

interface PasoConfirmarProps {
  form: IPublicarAutoForm;
  onPublicar: () => Promise<void>;
  loading: boolean;
}

export const PasoConfirmar = ({
  form,
  onPublicar,
  loading,
}: PasoConfirmarProps): React.JSX.Element => {
  const titulo = `${form.de_Marca} ${form.de_Modelo} ${form.nu_Anio}`;

  const fotoPrincipal =
    form.fotos.length > 0
      ? URL.createObjectURL(form.fotos[0])
      : 'https://via.placeholder.com/800x600?text=Sin+foto';

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h2 className="text-xl font-bold mb-2">Confirmar publicación</h2>
      <p className="text-gray-600 mb-6">
        Revisa la información antes de publicar tu auto
      </p>

      {/* Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Imagen */}
        <div className="relative h-64 rounded-2xl overflow-hidden bg-gray-100">
          <img
            src={fotoPrincipal}
            alt={titulo}
            className="absolute inset-0 w-full h-full object-cover"
            onLoad={() => {
              if (form.fotos.length > 0) {
                URL.revokeObjectURL(fotoPrincipal);
              }
            }}
          />
        </div>

        {/* Info */}
        <div>
          <h3 className="text-2xl font-bold mb-2">{titulo}</h3>

          <div className="flex items-center gap-2 text-gray-500 mb-4">
            <MapPin size={16} />
            {form.de_Ciudad}, {form.de_Estado}
          </div>

          <p className="text-3xl font-extrabold text-blue-600 mb-6">
            ${Number(form.im_Precio).toLocaleString()}
          </p>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-4 mb-6 text-gray-700">
            <div className="flex items-center gap-2">
              <Gauge size={18} />
              {Number(form.nu_Kilometraje).toLocaleString()} km
            </div>

            <div className="flex items-center gap-2">
              <Calendar size={18} />
              {form.nu_Anio}
            </div>

            <div className="flex items-center gap-2">
              <Settings size={18} />
              {form.id_Transmision == 1 ? 'Manual' : 'Automática'}
            </div>

            <div className="flex items-center gap-2">
              <Fuel size={18} />
              {form.id_Combustible == 1
                ? 'Gasolina'
                : form.id_Combustible == 2
                  ? 'Diésel'
                  : form.id_Combustible == 3
                    ? 'Híbrido'
                    : 'Eléctrico'}
            </div>
          </div>
        </div>
      </div>

      {/* Descripción */}
      <div className="mt-8">
        <h4 className="font-semibold mb-2">Descripción</h4>
        <p className="text-gray-700 leading-relaxed whitespace-pre-line">
          {form.de_Descripcion}
        </p>
      </div>

      {/* Disclaimer */}
      <div className="mt-8 flex items-start gap-3 rounded-xl bg-blue-50 p-4 text-blue-700">
        <CheckCircle size={20} className="mt-0.5" />
        <p className="text-sm">
          Al publicar aceptas que AutoMarket no intermedia la venta. Tu
          información de contacto proviene de tu cuenta y será visible para
          personas interesadas.
        </p>
      </div>

      {/* Acción */}
      <div className="mt-10 flex justify-end">
        <button
          type="button"
          onClick={onPublicar}
          disabled={loading}
          className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-60"
        >
          {loading ? 'Publicando…' : 'Publicar auto'}
        </button>
      </div>
    </div>
  );
};

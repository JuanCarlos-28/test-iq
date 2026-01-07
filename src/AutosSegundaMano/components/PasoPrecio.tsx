import React from 'react';
import { IPublicarAutoForm } from '../interfaces/autos.interfaces';

interface PasoPrecioUbicacionProps {
  form: IPublicarAutoForm;
  setForm: React.Dispatch<React.SetStateAction<IPublicarAutoForm>>;
}

export const PasoPrecioUbicacion = ({
  form,
  setForm,
}: PasoPrecioUbicacionProps): React.JSX.Element => {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      // Mantener números como número cuando aplique
      [name]:
        name === 'im_Precio' ? (value === '' ? '' : Number(value)) : value,
    }));
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h2 className="text-xl font-bold mb-2">Precio y ubicación</h2>
      <p className="text-gray-600 mb-6">
        Define el precio y dónde se encuentra el vehículo
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Precio */}
        <div>
          <label className="block text-sm font-medium mb-1">Precio *</label>
          <input
            type="number"
            name="im_Precio"
            value={form.im_Precio}
            onChange={handleChange}
            min={1}
            placeholder="Ej. 185000"
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <p className="text-xs text-gray-500 mt-1">
            Ingresa el precio total en pesos
          </p>
        </div>

        {/* Estado */}
        <div>
          <label className="block text-sm font-medium mb-1">Estado *</label>
          <input
            type="text"
            name="de_Estado"
            value={form.de_Estado}
            onChange={handleChange}
            placeholder="Ej. Sinaloa"
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Ciudad */}
        <div>
          <label className="block text-sm font-medium mb-1">Ciudad *</label>
          <input
            type="text"
            name="de_Ciudad"
            value={form.de_Ciudad}
            onChange={handleChange}
            placeholder="Ej. Mazatlán"
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>
    </div>
  );
};

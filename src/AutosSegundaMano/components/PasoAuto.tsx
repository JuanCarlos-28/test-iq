import React from 'react';
import { IPublicarAutoForm } from '../interfaces/autos.interfaces';

interface PasoAutoProps {
  form: {
    de_Marca: string;
    de_Modelo: string;
    nu_Anio: number | '';
    id_Transmision: number | '';
    id_Combustible: number | '';
    nu_Kilometraje: number | '';
    de_Descripcion: string;
  };
  setForm: React.Dispatch<React.SetStateAction<IPublicarAutoForm>>;
}

export const PasoAuto = ({
  form,
  setForm,
}: PasoAutoProps): React.JSX.Element => {
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ): void => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h2 className="text-xl font-bold mb-2">Datos del auto</h2>
      <p className="text-gray-600 mb-6">
        Ingresa la información básica del vehículo
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Marca */}
        <div>
          <label className="block text-sm font-medium mb-1">Marca *</label>
          <input
            name="de_Marca"
            value={form.de_Marca}
            onChange={handleChange}
            placeholder="Ej. Honda"
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Modelo */}
        <div>
          <label className="block text-sm font-medium mb-1">Modelo *</label>
          <input
            name="de_Modelo"
            value={form.de_Modelo}
            onChange={handleChange}
            placeholder="Ej. Civic"
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Año */}
        <div>
          <label className="block text-sm font-medium mb-1">Año *</label>
          <input
            type="number"
            name="nu_Anio"
            value={form.nu_Anio}
            onChange={handleChange}
            placeholder="Ej. 2018"
            min={1980}
            max={new Date().getFullYear()}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Kilometraje */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Kilometraje *
          </label>
          <input
            type="number"
            name="nu_Kilometraje"
            value={form.nu_Kilometraje}
            onChange={handleChange}
            placeholder="Ej. 85000"
            min={0}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Transmisión */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Transmisión *
          </label>
          <select
            name="id_Transmision"
            value={form.id_Transmision}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Selecciona</option>
            <option value={1}>Manual</option>
            <option value={2}>Automática</option>
          </select>
        </div>

        {/* Combustible */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Combustible *
          </label>
          <select
            name="id_Combustible"
            value={form.id_Combustible}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Selecciona</option>
            <option value={1}>Gasolina</option>
            <option value={2}>Diésel</option>
            <option value={3}>Híbrido</option>
            <option value={4}>Eléctrico</option>
          </select>
        </div>
      </div>

      {/* Descripción */}
      <div className="mt-6">
        <label className="block text-sm font-medium mb-1">Descripción *</label>
        <textarea
          name="de_Descripcion"
          value={form.de_Descripcion}
          onChange={handleChange}
          rows={4}
          placeholder="Describe el estado del auto, servicios, detalles importantes..."
          className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">
          Mínimo recomendado: 50 caracteres
        </p>
      </div>
    </div>
  );
};

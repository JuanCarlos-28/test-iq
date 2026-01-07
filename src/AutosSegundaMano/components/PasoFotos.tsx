import React from 'react';
import { X, ArrowUp, ArrowDown, ImagePlus } from 'lucide-react';
import { IPublicarAutoForm } from '../interfaces/autos.interfaces';

interface PasoFotosProps {
  form: IPublicarAutoForm;
  setForm: React.Dispatch<React.SetStateAction<IPublicarAutoForm>>;
  maxFotos?: number;
}

export const PasoFotos = ({
  form,
  setForm,
  maxFotos = 10,
}: PasoFotosProps): React.JSX.Element => {
  const handleAddFotos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const nuevas = Array.from(files).filter((f) =>
      ['image/jpeg', 'image/png', 'image/webp'].includes(f.type)
    );

    setForm((prev) => {
      const combinado = [...prev.fotos, ...nuevas].slice(0, maxFotos);
      return { ...prev, fotos: combinado };
    });

    // Reset input para permitir volver a seleccionar el mismo archivo
    e.target.value = '';
  };

  const handleRemove = (index: number) => {
    setForm((prev) => ({
      ...prev,
      fotos: prev.fotos.filter((_, i) => i !== index),
    }));
  };

  const moveFoto = (from: number, to: number) => {
    setForm((prev) => {
      if (to < 0 || to >= prev.fotos.length) return prev;
      const copia = [...prev.fotos];
      const [item] = copia.splice(from, 1);
      copia.splice(to, 0, item);
      return { ...prev, fotos: copia };
    });
  };

  const canContinue = form.fotos.length >= 3;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h2 className="text-xl font-bold mb-2">Fotos del auto</h2>
      <p className="text-gray-600 mb-6">
        Agrega al menos <strong>3 fotos reales</strong>. La primera será la foto
        principal.
      </p>

      {/* Selector */}
      <div className="mb-6">
        <label className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border cursor-pointer hover:bg-gray-50">
          <ImagePlus size={18} />
          <span>Agregar fotos</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            multiple
            onChange={handleAddFotos}
            className="hidden"
          />
        </label>

        <p className="text-xs text-gray-500 mt-2">
          Formatos: JPG, PNG, WEBP · Máx. {maxFotos} fotos
        </p>
      </div>

      {/* Grid previews */}
      {form.fotos.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {form.fotos.map((file, index) => {
            const url = URL.createObjectURL(file);
            return (
              <div
                key={`${file.name}-${index}`}
                className="relative rounded-xl overflow-hidden border"
              >
                {/* Preview */}
                <img
                  src={url}
                  alt={`Foto ${index + 1}`}
                  className="w-full h-32 object-cover"
                  onLoad={() => URL.revokeObjectURL(url)}
                />

                {/* Badge principal */}
                {index === 0 && (
                  <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                    Principal
                  </span>
                )}

                {/* Acciones */}
                <div className="absolute top-2 right-2 flex gap-1">
                  <button
                    type="button"
                    onClick={() => handleRemove(index)}
                    className="bg-white/90 rounded p-1 hover:bg-white"
                    aria-label="Eliminar foto"
                  >
                    <X size={14} />
                  </button>
                </div>

                <div className="absolute bottom-2 left-2 right-2 flex justify-between">
                  <button
                    type="button"
                    onClick={() => moveFoto(index, index - 1)}
                    disabled={index === 0}
                    className="bg-white/90 rounded p-1 hover:bg-white disabled:opacity-40"
                    aria-label="Subir foto"
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveFoto(index, index + 1)}
                    disabled={index === form.fotos.length - 1}
                    className="bg-white/90 rounded p-1 hover:bg-white disabled:opacity-40"
                    aria-label="Bajar foto"
                  >
                    <ArrowDown size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="border border-dashed rounded-xl p-10 text-center text-gray-500">
          Aún no has agregado fotos
        </div>
      )}

      {/* Validación */}
      <div className="mt-6">
        {!canContinue ? (
          <p className="text-sm text-red-600">
            Agrega al menos 3 fotos para continuar
          </p>
        ) : (
          <p className="text-sm text-green-600">¡Listo! Puedes continuar</p>
        )}
      </div>
    </div>
  );
};

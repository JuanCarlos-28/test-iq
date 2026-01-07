export const MiPerfil = () => (
  <div className="max-w-md space-y-4">
    <div>
      <label className="text-sm text-gray-600">Nombre</label>
      <input className="input" placeholder="Tu nombre" />
    </div>

    <div>
      <label className="text-sm text-gray-600">Teléfono</label>
      <input className="input" placeholder="55 1234 5678" />
    </div>

    <div>
      <label className="text-sm text-gray-600">Ciudad</label>
      <input className="input" placeholder="Mazatlán, Sinaloa" />
    </div>

    <button className="btn-primary w-full">Guardar cambios</button>
  </div>
);

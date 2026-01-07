export interface IAuto {
  id_Auto: number;
  id_Usuario: number;
  de_Marca: string;
  de_Modelo: string;
  nu_Anio: number;
  im_Precio: number;
  nu_Kilometraje: number;
  id_Transmision: number;
  de_Transmision: string;
  id_Combustible: number;
  de_Combustible: string;
  de_Descripcion?: string | null;
  de_Ciudad: string;
  de_Estado: string;
  sn_Activo: number;
  de_Estatus: string;
  fh_Publicacion: string; // viene como ISO desde SQL
  de_FotoPrincipal?: string | null;
}

export interface IFiltrosAutos {
  de_Marca?: string;
  de_Modelo?: string;
  de_Ciudad?: string;
  de_Estado?: string;
  im_PrecioMin?: number;
  im_PrecioMax?: number;
  id_Transmision?: number;
  id_Combustible?: number;
  sn_Activo?: number;
  sn_Limitar?: number;
}

export interface IAutoDetalle {
  id_Auto: number;
  de_Marca: string;
  de_Modelo: string;
  nu_Anio: number;
  im_Precio: number;
  nu_Kilometraje: number;
  de_Ciudad: string;
  de_Estado: string;
  de_Descripcion?: string | null;
  de_Transmision: string;
  de_Combustible: string;
  vendedor: {
    de_Nombre: string;
    de_Telefono: string;
    sn_Verificado: number;
    nu_AutosPublicados: number;
  };

  fotos: string[]; // URLs
}

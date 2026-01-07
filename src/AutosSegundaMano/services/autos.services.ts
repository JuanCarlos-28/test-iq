import { apiFetch } from './api';
import { IApiResponse } from '../interfaces/api.interfaces';
import {
  IAuto,
  IAutoDetalle,
  IFiltrosAutos,
} from '../interfaces/autos.interfaces';

const apiURL = '/autos';

export const autosAPI = {
  getAll: (): Promise<IApiResponse<IAuto[]>> =>
    apiFetch<IApiResponse<IAuto[]>>(`${apiURL}/getAutos`),
  getFiltered: (
    filtros: Partial<IFiltrosAutos>
  ): Promise<IApiResponse<IAuto[]>> =>
    apiFetch<IApiResponse<IAuto[]>>(`${apiURL}/getAutos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(filtros),
    }),

  getById: (id: number): Promise<IApiResponse<IAutoDetalle>> =>
    apiFetch<IApiResponse<IAutoDetalle>>(`${apiURL}/getAutos/${id}`),

  create: (data: Partial<IAuto>): Promise<IApiResponse<IAuto>> =>
    apiFetch(`${apiURL}/createAutos`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (data: Partial<IAuto>): Promise<IApiResponse<IAuto>> =>
    apiFetch(`${apiURL}/updateAutos`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  delete: (data: Partial<IAuto>): Promise<IApiResponse<IAuto>> =>
    apiFetch(`${apiURL}/deleteAutos`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

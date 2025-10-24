export interface Captura {
  id?: number;          // opcional al crear
  bote_id: number;
  especie: string;
  pescador?: string;
  foto_url: string;
  fecha?: string;       // se puede setear automáticamente con Supabase
}
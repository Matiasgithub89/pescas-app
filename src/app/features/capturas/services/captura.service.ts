// src/app/features/capturas/services/captura.service.ts
import { Injectable } from '@angular/core';
import { SupabaseService } from '../../../core/services/supabase.service';
import { Captura } from '../../../core/models/camptura.mode';


@Injectable({
  providedIn: 'root',
})
export class CapturaService {
  private tabla = 'capturas';
  private carpetaStorage = 'capturas';

  constructor(private supabase: SupabaseService) {}

  // Guardar una captura completa (foto + datos)
  async guardarCaptura(captura: Captura, fotoFile: File): Promise<Captura | null> {
    // 1️⃣ Subir la foto
    const fotoUrl = await this.supabase.uploadFile(fotoFile, this.carpetaStorage);
    if (!fotoUrl) return null;

    // 2️⃣ Insertar registro en la tabla
    const nuevoRegistro: Captura = {
      ...captura,
      foto_url: fotoUrl,
    };

    const resultado = await this.supabase.insert<Captura>(this.tabla, nuevoRegistro);

    return resultado; // insert ahora devuelve T | null directamente
  }

  // Obtener contador de capturas por bote
  async obtenerContador(bote_id: number): Promise<number> {
    const capturas = await this.supabase.select<Captura>(this.tabla, { bote_id });
    return capturas?.length ?? 0;
  }

  // Obtener todas las capturas de un bote (opcional, para mostrar listado)
  async obtenerCapturas(bote_id: number): Promise<Captura[]> {
    const capturas = await this.supabase.select<Captura>(this.tabla, { bote_id });
    return capturas ?? [];
  }
}

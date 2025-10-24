import { Injectable } from '@angular/core';
import { createClient, SupabaseClient, PostgrestResponse } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment.development';


@Injectable({
  providedIn: 'root',
})
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(environment.supabaseUrl, environment.supabaseKey);
  }

 async uploadFile(file: File, carpeta: string): Promise<string | null> {
    const filePath = `${carpeta}/${Date.now()}_${file.name}`;

    // Subir el archivo
    const { data: uploadData, error: uploadError } = await this.supabase.storage
        .from(carpeta)
        .upload(filePath, file);

    if (uploadError) {
        console.error('Error subiendo archivo:', uploadError);
        return null;
    }

    // Obtener URL pública
    const { data: publicData } = this.supabase.storage.from(carpeta).getPublicUrl(filePath);

    return publicData.publicUrl;
    }


  async insert<T>(tabla: string, data: T): Promise<T | null> {
    const { data: result, error } = await this.supabase
        .from(tabla)        // <- aquí va solo el string con el nombre de la tabla
        .insert(data)
        .select();          

    if (error) {
        console.error('Error insertando en tabla', tabla, error);
        return null;
    }

    return result ? result[0] : null;
    }



  async select<T>(tabla: string, filtros: Partial<T> = {}): Promise<T[] | null> {
    let query = this.supabase.from(tabla).select('*');

    // Aplicar filtros
    for (const key in filtros) {
        query = query.eq(key, (filtros as any)[key]);
    }

    const { data, error } = await query;

    if (error) {
        console.error('Error obteniendo datos de', tabla, error);
        return null;
    }

    return data ?? null;
    }
}

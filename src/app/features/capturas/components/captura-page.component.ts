// src/app/features/capturas/pages/captura-page.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CapturaService } from '../services/captura.service';
import { Captura } from '../../../core/models/camptura.mode';

@Component({
  selector: 'app-captura-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './captura-page.component.html', // corregido
})
export class CapturaPageComponent implements OnInit {
  capturaForm!: FormGroup;
  fotoFile?: File;
  contador: number = 0;
  boteId: number = 1; // ejemplo: se puede obtener de query param del QR

  constructor(
    private fb: FormBuilder,
    private capturaService: CapturaService
  ) {}

  ngOnInit(): void {
    this.capturaForm = this.fb.group({
      especie: ['', Validators.required],
      pescador: [''],
      foto: [null, Validators.required],
    });

    this.actualizarContador();
  }

  // Método de prueba para guardar una captura mock
  async testMockCaptura() {
    const base64Pixel = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAAWgmWQ0AAAAASUVORK5CYII=';
    const byteCharacters = atob(base64Pixel);
    const byteNumbers = new Array(byteCharacters.length).fill(0).map((_, i) => byteCharacters.charCodeAt(i));
    const byteArray = new Uint8Array(byteNumbers);
    const mockFile = new File([byteArray], 'test.png', { type: 'image/png' });

    const mockCaptura: Captura = {
      bote_id: this.boteId,
      especie: 'Pejerrey',
      pescador: 'Mock Pescador',
      foto_url: '', // se setea en el servicio
    };

    const resultado = await this.capturaService.guardarCaptura(mockCaptura, mockFile);

    if (resultado) {
      console.log('✅ Captura mock guardada correctamente:', resultado);
      alert('Captura mock guardada correctamente! Revisa Supabase.');
      this.actualizarContador();
    } else {
      console.error('❌ Error guardando captura mock.');
      alert('Error guardando captura mock.');
    }
  }

  
  //fin método prueba
  onFotoSeleccionada(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.fotoFile = input.files[0];
    }
  }

  async guardarCaptura() {
    if (!this.fotoFile || this.capturaForm.invalid) return;

    const nuevaCaptura: Captura = {
      bote_id: this.boteId,
      especie: this.capturaForm.value.especie,
      pescador: this.capturaForm.value.pescador,
      foto_url: '', // se setea en el servicio
    };

    const resultado = await this.capturaService.guardarCaptura(nuevaCaptura, this.fotoFile);

    if (resultado) {
      alert('Captura guardada correctamente!');
      this.capturaForm.reset();
      this.fotoFile = undefined;
      this.actualizarContador();
    } else {
      alert('Error guardando la captura.');
    }
  }

  private async actualizarContador() {
    this.contador = await this.capturaService.obtenerContador(this.boteId);
  }
  
}

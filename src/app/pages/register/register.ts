import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class Register {
  private fb = inject(FormBuilder);

  readonly categorias = [
    'Preguerra',
    'Clásico anterior a 1966',
    'Clásico 1966-1975',
    'Youngtimer',
  ];

  enviado = signal(false);
  inscrito = signal('');

  form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    dni: ['', [Validators.required, Validators.pattern(/^([0-9]{8}|[XYZxyz][0-9]{7})[A-Za-z]$/)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.required, Validators.pattern(/^[6-9][0-9]{8}$/)]],
    marca: ['', Validators.required],
    modelo: ['', Validators.required],
    anno: [
      1960,
      [Validators.required, Validators.min(1886), Validators.max(new Date().getFullYear() - 25)],
    ],
    matricula: [
      '',
      [Validators.required, Validators.pattern(/^([0-9]{4}[A-Za-z]{3}|[A-Za-z]{1,2}-?[0-9]{4}-?[A-Za-z]{1,2})$/)],
    ],
    categoria: ['', Validators.required],
    potencia: [50, [Validators.required, Validators.min(1), Validators.max(1000)]],
    condiciones: [false, Validators.requiredTrue],
  });

  /** Un campo se considera con error si es inválido y se ha tocado o se intentó enviar. */
  invalido(campo: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[campo];
    return c.invalid && (c.touched || this.enviado());
  }

  enviar() {
    this.enviado.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.inscrito.set(`${v.nombre} con ${v.marca} ${v.modelo} (${v.anno})`);
  }

  reiniciar() {
    this.form.reset();
    this.enviado.set(false);
    this.inscrito.set('');
  }
}

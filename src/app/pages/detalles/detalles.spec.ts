import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Detalles } from './detalles';

describe('Detalles', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({
      imports: [Detalles],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    expect(TestBed.createComponent(Detalles).componentInstance).toBeTruthy();
  });
});

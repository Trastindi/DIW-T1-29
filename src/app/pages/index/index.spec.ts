import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Index } from './index';

describe('Index', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({
      imports: [Index],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    expect(TestBed.createComponent(Index).componentInstance).toBeTruthy();
  });
});

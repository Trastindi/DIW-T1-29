import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Schedule } from './schedule';

describe('Schedule', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({
      imports: [Schedule],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    expect(TestBed.createComponent(Schedule).componentInstance).toBeTruthy();
  });
});

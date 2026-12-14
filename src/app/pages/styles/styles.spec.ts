import { TestBed } from '@angular/core/testing';
import { Styles } from './styles';

describe('Styles', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [Styles] }).compileComponents();
    expect(TestBed.createComponent(Styles).componentInstance).toBeTruthy();
  });
});

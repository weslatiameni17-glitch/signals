import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EbooksListe } from './ebooks-liste';

describe('EbooksListe', () => {
  let component: EbooksListe;
  let fixture: ComponentFixture<EbooksListe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EbooksListe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EbooksListe);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

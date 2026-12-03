import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { CartNotification } from './cart-notification';

describe('CartNotification', () => {
  let component: CartNotification;
  let fixture: ComponentFixture<CartNotification>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartNotification],
      providers: [
        { provide: MatDialogRef, useValue: { close: () => undefined } },
        { provide: MAT_DIALOG_DATA, useValue: { message: 'Test message', action: 'add' } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CartNotification);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

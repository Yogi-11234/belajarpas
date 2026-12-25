import { validateUserForm } from '../src/utils/validation.js';

describe('validateUserForm', () => {
  it('menolak nama kosong atau hanya spasi', () => {
    const empty = validateUserForm({ name: '', email: 'budi@gmail.com' });
    expect(empty.isValid).toBe(false);
    expect(empty.errors.name).toBeTruthy();

    const spaces = validateUserForm({ name: '     ', email: 'budi@gmail.com' });
    expect(spaces.isValid).toBe(false);
    expect(spaces.errors.name).toBeTruthy();
  });

  it('membuang spasi di awal dan akhir nama serta email', () => {
    const result = validateUserForm({
      name: '  Siti Rahma  ',
      email: '  siti@student.ui.ac.id  ',
    });

    expect(result.isValid).toBe(true);
    expect(result.cleanedUser).toEqual({
      name: 'Siti Rahma',
      email: 'siti@student.ui.ac.id',
    });
  });

  it('menolak format email tanpa @, tanpa domain, atau dengan spasi', () => {
    const invalidEmails = [
      '',
      '   ',
      'budi.gmail.com',
      'budi@',
      '@gmail.com',
      'budi@domain',
      'budi@.com',
      'budi@domain..com',
      'budi@domain.c',
      'budi santoso@gmail.com',
      'budi@domain.com.',
    ];

    invalidEmails.forEach((email) => {
      const result = validateUserForm({ name: 'Budi', email });
      expect(result.isValid).toBe(false);
      expect(result.errors.email).toBeTruthy();
    });
  });

  it('menerima format email umum dan subdomain kampus', () => {
    const validEmails = [
      'raka@gmail.com',
      'raka.pratama+kuis@student.itb.ac.id',
      'halo@belajar-pas.co.id',
    ];

    validEmails.forEach((email) => {
      const result = validateUserForm({ name: 'Raka', email });
      expect(result.isValid).toBe(true);
      expect(result.errors).toEqual({});
    });
  });
});
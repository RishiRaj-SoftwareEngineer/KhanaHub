import { StorageService } from './storage.service';

describe('StorageService', () => {
  let service: StorageService;

  beforeEach(() => {
    localStorage.clear();
    service = new StorageService();
  });

  it('round-trips typed JSON values', () => {
    service.set('test-value', { count: 2 });

    expect(service.get<{ count: number }>('test-value')).toEqual({ count: 2 });
  });

  it('returns null for malformed JSON instead of throwing', () => {
    localStorage.setItem('bad-value', '{not-json');

    expect(service.get('bad-value')).toBeNull();
  });
});

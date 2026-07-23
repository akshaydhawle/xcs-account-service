import { NotFoundException } from '@nestjs/common';
import { AccountsService } from './accounts.service';

describe('AccountsService', () => {
  let service: AccountsService;

  beforeEach(() => {
    service = new AccountsService();
  });

  it('creates and lists accounts', () => {
    const created = service.create({
      name: 'Acme',
      email: 'acme@example.com',
    });
    expect(created.id).toBeDefined();
    expect(service.findAll()).toHaveLength(1);
  });

  it('replaces, patches, and deletes', () => {
    const created = service.create({
      name: 'Acme',
      email: 'acme@example.com',
    });

    service.replace(created.id, {
      name: 'Acme Corp',
      email: 'corp@example.com',
    });
    expect(service.findOne(created.id).name).toBe('Acme Corp');

    service.update(created.id, { name: 'Acme Inc' });
    expect(service.findOne(created.id).name).toBe('Acme Inc');

    service.remove(created.id);
    expect(() => service.findOne(created.id)).toThrow(NotFoundException);
  });
});

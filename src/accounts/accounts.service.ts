import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';

export interface Account {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

@Injectable()
export class AccountsService {
  private readonly accounts = new Map<string, Account>();
  private nextId = 1;

  findAll(): Account[] {
    return Array.from(this.accounts.values());
  }

  findOne(id: string): Account {
    const account = this.accounts.get(id);
    if (!account) {
      throw new NotFoundException(`Account ${id} not found`);
    }
    return account;
  }

  create(dto: CreateAccountDto): Account {
    const now = new Date().toISOString();
    const account: Account = {
      id: String(this.nextId++),
      name: dto.name,
      email: dto.email,
      createdAt: now,
      updatedAt: now,
    };
    this.accounts.set(account.id, account);
    return account;
  }

  replace(id: string, dto: CreateAccountDto): Account {
    this.findOne(id);
    const now = new Date().toISOString();
    const existing = this.accounts.get(id)!;
    const account: Account = {
      id,
      name: dto.name,
      email: dto.email,
      createdAt: existing.createdAt,
      updatedAt: now,
    };
    this.accounts.set(id, account);
    return account;
  }

  update(id: string, dto: UpdateAccountDto): Account {
    const existing = this.findOne(id);
    const account: Account = {
      ...existing,
      ...dto,
      updatedAt: new Date().toISOString(),
    };
    this.accounts.set(id, account);
    return account;
  }

  remove(id: string): void {
    this.findOne(id);
    this.accounts.delete(id);
  }
}

"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountsService = void 0;
const common_1 = require("@nestjs/common");
let AccountsService = class AccountsService {
    accounts = new Map();
    nextId = 1;
    findAll() {
        return Array.from(this.accounts.values());
    }
    findOne(id) {
        const account = this.accounts.get(id);
        if (!account) {
            throw new common_1.NotFoundException(`Account ${id} not found`);
        }
        return account;
    }
    create(dto) {
        const now = new Date().toISOString();
        const account = {
            id: String(this.nextId++),
            name: dto.name,
            email: dto.email,
            createdAt: now,
            updatedAt: now,
        };
        this.accounts.set(account.id, account);
        return account;
    }
    replace(id, dto) {
        this.findOne(id);
        const now = new Date().toISOString();
        const existing = this.accounts.get(id);
        const account = {
            id,
            name: dto.name,
            email: dto.email,
            createdAt: existing.createdAt,
            updatedAt: now,
        };
        this.accounts.set(id, account);
        return account;
    }
    update(id, dto) {
        const existing = this.findOne(id);
        const account = {
            ...existing,
            ...dto,
            updatedAt: new Date().toISOString(),
        };
        this.accounts.set(id, account);
        return account;
    }
    remove(id) {
        this.findOne(id);
        this.accounts.delete(id);
    }
};
exports.AccountsService = AccountsService;
exports.AccountsService = AccountsService = __decorate([
    (0, common_1.Injectable)()
], AccountsService);
//# sourceMappingURL=accounts.service.js.map
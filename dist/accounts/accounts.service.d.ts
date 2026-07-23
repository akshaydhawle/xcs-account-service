import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';
export interface Account {
    id: string;
    name: string;
    email: string;
    createdAt: string;
    updatedAt: string;
}
export declare class AccountsService {
    private readonly accounts;
    private nextId;
    findAll(): Account[];
    findOne(id: string): Account;
    create(dto: CreateAccountDto): Account;
    replace(id: string, dto: CreateAccountDto): Account;
    update(id: string, dto: UpdateAccountDto): Account;
    remove(id: string): void;
}

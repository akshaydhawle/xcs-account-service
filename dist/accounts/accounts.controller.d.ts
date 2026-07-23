import { AccountsService } from './accounts.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';
export declare class AccountsController {
    private readonly accountsService;
    constructor(accountsService: AccountsService);
    findAll(): import("./accounts.service").Account[];
    findOne(id: string): import("./accounts.service").Account;
    create(dto: CreateAccountDto): import("./accounts.service").Account;
    replace(id: string, dto: CreateAccountDto): import("./accounts.service").Account;
    update(id: string, dto: UpdateAccountDto): import("./accounts.service").Account;
    remove(id: string): void;
}

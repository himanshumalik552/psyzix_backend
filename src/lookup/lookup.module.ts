import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import {
    LookupRoleController,
    LookupStatusController
} from './lookup.controller';
import { LookupService } from './lookup.service';

@Module({
    imports: [CacheModule.register()],
    controllers: [
        LookupStatusController,
        LookupRoleController,
    ],
    providers: [LookupService],
})
export class LookupModule { }

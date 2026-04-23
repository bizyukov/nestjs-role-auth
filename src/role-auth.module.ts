import { DynamicModule, Global, Module } from '@nestjs/common';
import { RolesGuard } from './guards/roles.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RoleAuthModuleOptions } from './interfaces/role-options.interface';

@Global()
@Module({})
export class RoleAuthModule {
  /**
   * Register the module globally.
   * @param options Optional configuration (roles extraction, etc.)
   */
  static forRoot(options?: RoleAuthModuleOptions): DynamicModule {
    return {
      module: RoleAuthModule,
      providers: [
        {
          provide: 'ROLE_AUTH_OPTIONS',
          useValue: options ?? {},
        },
        RolesGuard,
        JwtAuthGuard,
      ],
      exports: [RolesGuard, JwtAuthGuard],
    };
  }
}
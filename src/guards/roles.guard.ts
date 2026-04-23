import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  Optional,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { RoleAuthModuleOptions } from '../interfaces/role-options.interface';

@Injectable()
export class RolesGuard implements CanActivate {
  private readonly rolesExtractor: (user: any) => string[];

  constructor(
    private reflector: Reflector,
    @Optional() @Inject('ROLE_AUTH_OPTIONS') options?: RoleAuthModuleOptions,
  ) {
    this.rolesExtractor = options?.rolesExtractor ?? ((user) => [user?.role]);
  }

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    // No roles required – allow access
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    if (!user) {
      return false;
    }

    const userRoles = this.rolesExtractor(user);
    return requiredRoles.some((role) => userRoles.includes(role));
  }
}
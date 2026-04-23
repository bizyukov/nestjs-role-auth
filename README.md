# @bizyukov/nestjs-role-auth

[![npm version](https://img.shields.io/npm/v/@bizyukov/nestjs-role-auth.svg)](https://www.npmjs.com/package/@bizyukov/nestjs-role-auth)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![NestJS](https://img.shields.io/badge/NestJS-%5E11.0.0-red)](https://nestjs.com)

Plug-and-play **role-based authorization** and **JWT authentication** for NestJS.

Zero-config for common use cases, fully configurable for advanced scenarios.

## Features

- 🛡️ **RolesGuard** – restrict endpoints to specific roles
- 🔐 **JwtAuthGuard** – combines JWT authentication with optional role checks
- 🧩 Custom role extraction – supports arrays, custom logic, or multiple roles per user
- 🌍 Global module – import `RoleAuthModule.forRoot()` once
- 🪶 Lightweight – no additional dependencies beyond Passport/JWT

## Installation

```bash
npm install @bizyukov/nestjs-role-auth passport passport-jwt @nestjs/passport @nestjs/jwt
```

Make sure you have a JWT strategy configured. See NestJS Authentication docs.

## Quick Start
### 1. Import the module globally
```typescript
// app.module.ts
import { Module } from '@nestjs/common';
import { RoleAuthModule } from '@bizyukov/nestjs-role-auth';

@Module({
  imports: [
    RoleAuthModule.forRoot(),
    // ... other modules
  ],
})
export class AppModule {}
```

### 2. Protect routes with @Roles() and JwtAuthGuard
```typescript
// admin.controller.ts
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard, Roles, UserRole } from '@bizyukov/nestjs-role-auth';

@Controller('admin')
@UseGuards(JwtAuthGuard)
export class AdminController {
  @Get()
  @Roles(UserRole.ADMIN)
  findAll() {
    return 'This is only for admins';
  }

  @Get('dashboard')
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  dashboard() {
    return 'Admins and managers can see this';
  }
}
```
Now only authenticated users with the required roles can access these endpoints.

## Advanced Configuration
### Custom role extraction
By default the guard reads user.role (single string). You can change this globally:
```typescript
RoleAuthModule.forRoot({
  rolesExtractor: (user) => user.roles ?? [user.role], // supports arrays
})
```

## Using only the RolesGuard (without JWT)
If you already have authentication handled, you can use RolesGuard directly:
```typescript
@UseGuards(MyAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
```

## API Reference

| Export | Description |
| :--- | :--- |
| `RoleAuthModule.forRoot(options?)` | Глобальная регистрация модуля |
| `Roles(...roles: UserRole[])` | Декоратор для установки необходимых ролей |
| `RolesGuard` | Guard, который проверяет метаданные `@Roles()` |
| `JwtAuthGuard` | Guard, выполняющий JWT-авторизацию и проверку ролей |
| `UserRole` | Enum стандартных ролей (`USER`, `ADMIN`, `MANAGER`, `CONTENT`) |
| `RoleAuthModuleOptions` | Интерфейс для настройки `rolesExtractor` |

## Compatibility

* **NestJS**: 11+
* **Dependencies**: `passport`, `passport-jwt`

## License

MIT © 2025 bizyukov

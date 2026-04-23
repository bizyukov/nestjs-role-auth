/**
 * Options for configuring the RolesGuard.
 */
export interface RoleAuthModuleOptions {
  /**
   * Custom function to extract roles from the authenticated user object.
   * Default: `user => [user.role]`
   */
  rolesExtractor?: (user: any) => string[];
}
export enum UserRole {
  User = 'user',
  Admin = 'admin',
}

export interface IAuthTokenPayload {
  readonly sub: string;
  readonly email: string;
  readonly role: UserRole;
}

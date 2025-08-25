import { ISystemUser, SystemUserAddress } from './systemUser.interface';

export class AdminUser implements ISystemUser {
  constructor(
    public firstName: string,
    public userName: string,
  ) {}

  async getAddresses(): Promise<SystemUserAddress[]> {
    return new Promise((resolve) => {
      return setTimeout(() => {
        return resolve([
          { street: 'Av. Brasil', number: 50 },
          { street: 'Rua A.', number: 40 },
        ]);
      }, 2000);
    });
  }
}

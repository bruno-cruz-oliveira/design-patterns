import { AdminUser } from './adminUser';
import { ISystemUser, SystemUserAddress } from './systemUser.interface';

export class SystemUserProxy implements ISystemUser {
  private realUser: ISystemUser | null = null;
  private realUserAddresses: SystemUserAddress[] | null = null;

  constructor(
    public firstName: string,
    public userName: string,
  ) {}

  private createUser(): ISystemUser {
    if (this.realUser === null) {
      this.realUser = new AdminUser(this.firstName, this.userName);
    }

    return this.realUser;
  }

  async getAddresses(): Promise<SystemUserAddress[]> {
    this.realUser = this.createUser();

    if (this.realUserAddresses === null) {
      this.realUserAddresses = await this.realUser.getAddresses();
    }

    return this.realUserAddresses;
  }
}

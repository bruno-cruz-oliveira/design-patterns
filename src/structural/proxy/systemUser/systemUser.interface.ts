export type SystemUserAddress = {
  street: string;
  number: number;
};

export interface ISystemUser {
  firstName: string;
  userName: string;
  getAddresses(): Promise<SystemUserAddress[]>;
}

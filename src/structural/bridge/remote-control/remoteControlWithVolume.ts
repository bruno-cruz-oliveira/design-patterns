import { DeviceImplementation } from '../device/deviceImplementation';
import { RemoteControl } from './remoteControl';

export class RemoteControlWithVolume extends RemoteControl {
  volumeUp(): void {
    const oldVolume = this.device.getVolume();
    this.device.setVolume(this.device.getVolume() + 10);
    console.log(
      `${this.device.getName()} has a volume ${oldVolume} now have ${this.device.getName()}`,
    );
  }

  volumeDown(): void {
    const oldVolume = this.device.getVolume();
    this.device.setVolume(this.device.getVolume() - 10);
    console.log(
      `${this.device.getName()} has a volume ${oldVolume} now have ${this.device.getName()}`,
    );
  }
}

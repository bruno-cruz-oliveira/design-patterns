import { SystemUserProxy } from './systemUser/systemUserProxy';

(async function clientCode(): Promise<void> {
  const user = new SystemUserProxy('Luiz', 'LuizOtavio');
  console.log('This will take 2 seconds');
  console.log(await user.getAddresses());

  console.log('This will happen again (CACHE)');
  for (let i = 0; i < 5; i++) {
    console.log(await user.getAddresses());
  }
})();

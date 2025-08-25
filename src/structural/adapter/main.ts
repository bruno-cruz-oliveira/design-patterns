import {
  EmailValidatorProtocol,
  EmailValidatorFnProtocol,
} from './validation/emailValidatorProtocol';
import { EmailValidatorClassAdapter } from './validation/emailValidatorClassAdapter';
import { emailValidatorFnAdapter } from './validation/emailValidatorFnAdapter';

function validaEmailClass(
  emailValidator: EmailValidatorProtocol,
  email: string,
): void {
  if (emailValidator.isEmail(email)) {
    console.log('Email é válido (CLASS)');
  } else {
    console.log('Email é inválido (CLASS)');
  }
}

function validaEmailFn(
  emailValidator: EmailValidatorFnProtocol,
  email: string,
): void {
  if (emailValidator(email)) {
    console.log('Email é válido (FN)');
  } else {
    console.log('Email é inválido (FN)');
  }
}

const email = 'luizomf@gmail.com';
validaEmailClass(new EmailValidatorClassAdapter(), email);
validaEmailFn(emailValidatorFnAdapter, email);

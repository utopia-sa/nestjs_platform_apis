import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';
import * as validator from 'validator';

export function IsEmailOrPhone(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isEmailOrPhone',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          // Adjust phone logic as needed for your locale
          const isEmail = typeof value === 'string' && validator.isEmail(value);
          const isPhone =
            typeof value === 'string' && validator.isMobilePhone(value, 'any');
          return isEmail || isPhone;
        },
        defaultMessage(args: ValidationArguments) {
          return 'Identifier must be a valid email or phone number';
        },
      },
    });
  };
}

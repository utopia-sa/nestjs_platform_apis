import { RegisterIdentifierDto } from '../dto/register-identifier.dto';

export interface IRegistrationStrategy {
  registerIdentifier(userIdentifier: RegisterIdentifierDto): Promise<void>;
}

export class CreateZohoContactDto {
  First_Name?: string;
  Last_Name: string;
  Email?: string;
  Phone?: string;
  Mobile?: string;
  Account_Name?: string;
  Source_Type?: string = 'Form API';
}

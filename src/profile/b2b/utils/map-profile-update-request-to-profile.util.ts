import { CityEntity } from 'src/location/entitites/city.entity';
import { BusinessProfileEntity } from '../entities/b2b-profile.entity';
import { ProfileChangeRequestEntity } from '../entities/profile-change-request.entity';
import { CountryEntity } from 'src/location/entitites/country.entity';
type BusinessProfileWithMeta = BusinessProfileEntity & {
  rejectionReason?: string;
};

export function mapProfileUpdateRequestToProfileShape(
  item: ProfileChangeRequestEntity,
): BusinessProfileWithMeta {
  const profile = item.businessProfile;
  const pendingData = item.snapshot;

  if (!pendingData) {
    return profile;
  }

  return {
    ...profile,
    ...pendingData,
    id: item.id,
    status: item.status,
    company: {
      ...profile.company,
      city: pendingData.companyCity
        ? ({
            id: pendingData.companyCity,
            name: pendingData.companyCityName,
          } as CityEntity)
        : profile.company?.city,
      country: pendingData.companyCountry
        ? ({
            id: pendingData.companyCountry,
            name: pendingData.companyCountryName,
          } as CountryEntity)
        : profile.company?.country,
      name: pendingData.companyName || profile.company?.name,
      address: pendingData.companyAddress || profile.company?.address,
      postalCode: pendingData.companyPostalCode || profile.company?.postalCode,
      certificateUrl: pendingData.certificateUrl || profile.company?.certificateUrl,
    },
    rejectionReason: item.performingComment,
  } as BusinessProfileWithMeta;
}

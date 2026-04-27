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
    companyCity: pendingData.companyCity
      ? ({
          id: pendingData.companyCity,
          name: pendingData.companyCityName,
        } as CityEntity)
      : profile.companyCity,
    companyCountry: pendingData.companyCountry
      ? ({
          id: pendingData.companyCountry,
          name: pendingData.companyCountryName,
        } as CountryEntity)
      : profile.companyCountry,
    rejectionReason: item.performingComment,
  } as BusinessProfileWithMeta;
}

import { CityEntity } from 'src/location/entitites/city.entity';
import { BusinessProfileEntity } from '../entities/b2b-profile.entity';
import { ProfileChangeRequestEntity } from '../entities/profile-change-request.entity';
import { CountryEntity } from 'src/location/entitites/country.entity';
import { AssetEntity } from 'src/upload-assets/assets.entity';

/**
 * Merges the current profile with the pending changes from a change request
 * to create a 'preview' version of the profile.
 * The changes in the request (snapshot) take precedence.
 */
export function mapProfileUpdateRequestToProfileShape(
  item: ProfileChangeRequestEntity,
): BusinessProfileEntity {
  const profile = item.businessProfile;
  const pendingData = item.snapshot;

  if (!pendingData) {
    return profile;
  }

  // Merge profile with pending data, prioritizing pending data
  return {
    ...profile,
    ...pendingData,
    id: item.id, // Ensure ID is preserved
    status: item.status,
    // Map relation IDs back to dummy objects for consistent shape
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
    rejectionReason: item.performingComment || undefined,
    // certificate: pendingData.certificateId
    //   ? ({ id: pendingData.certificateId } as AssetEntity)
    //   : profile.certificate,
    // certificateUrl: pendingData.certificateUrl || profile.certificateUrl,
  } as BusinessProfileEntity;
}

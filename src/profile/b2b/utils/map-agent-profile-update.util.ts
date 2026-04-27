import { AgentProfileUpdateDto } from '../dto/responses/agent-profiles-updates.dto';
import { ProfileChangeRequestEntity } from '../entities/profile-change-request.entity';

export function mapAgentProfileUpdates(
  items: ProfileChangeRequestEntity[],
): AgentProfileUpdateDto[] {
  return items.map((item) => {
    const profile = item.businessProfile;
    console.log(item.snapshot);
    return {
      id: item.id,
      companyName: profile?.company?.name ?? item.snapshot?.companyName,
      clientName: profile?.name ?? item.snapshot?.name,
      country:
        profile?.company?.country?.name ?? item.snapshot?.companyCountryName,
      city: profile?.company?.city?.name ?? item.snapshot?.companyCityName,
      createdAt: item.createdDate,
      status: item.status,
      reason: item.reason,
      identifier: profile?.user?.identifier,
    };
  });
}

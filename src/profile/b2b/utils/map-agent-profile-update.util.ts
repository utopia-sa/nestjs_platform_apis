import { AgentProfileUpdateDto } from '../dto/responses/agent-profiles-updates.dto';
import { ProfileChangeRequestEntity } from '../entities/profile-change-request.entity';

export function mapAgentProfileUpdates(
  items: ProfileChangeRequestEntity[],
): AgentProfileUpdateDto[] {
  return items.map((item) => {
    const profile = item.businessProfile;

    return {
      id: item.id,
      companyName: profile?.companyName,
      clientName: profile?.name,
      country: profile?.companyCountry?.name,
      city: profile?.companyCity?.name,
      createdAt: item.createdDate,
      status: profile?.status,
    };
  });
}

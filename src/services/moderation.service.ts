import { moderationRepository } from '../repositories/moderation.repository';
import { ReportTargetType } from '../types/models/moderation.model';

export class ModerationService {
  private AUTO_HIDE_THRESHOLD = 5;

  async submitReport(targetType: ReportTargetType, targetId: string, reporterId: string, reason: string): Promise<void> {
    // 1. Log the report in the reports collection
    await moderationRepository.createReport({
      targetType,
      targetId,
      reporterId,
      reason,
      status: 'pending',
      timestamp: Date.now()
    });

    // 2. Check for unique reporter threshold to apply optimistic hiding
    const uniqueCount = await moderationRepository.getUniqueReporterCount(targetId);

    if (uniqueCount >= this.AUTO_HIDE_THRESHOLD) {
      await this.applyOptimisticHide(targetType, targetId);
    }
  }

  private async applyOptimisticHide(targetType: ReportTargetType, targetId: string): Promise<void> {
    console.warn(`[MODERATION] Threshold reached. Hiding ${targetType} ID: ${targetId}`);
    
    switch (targetType) {
      case 'post':
        // TODO: Plug in real postRepository.hidePost(targetId) when built
        console.log(`[STUB] postRepository.hidePost('${targetId}') executed.`);
        break;
      case 'community':
        // TODO: Plug in real communityRepository.updateVisibility(targetId, 'hidden')
        console.log(`[STUB] communityRepository.updateVisibility('${targetId}', 'hidden') executed.`);
        break;
      case 'listing':
        // TODO: Plug in real marketplaceRepository.archiveListing(targetId)
        console.log(`[STUB] marketplaceRepository.archiveListing('${targetId}') executed.`);
        break;
      // Handle other cases...
      default:
        console.log(`[STUB] No auto-hide handler configured for target type: ${targetType}`);
    }
  }
}

export const moderationService = new ModerationService();

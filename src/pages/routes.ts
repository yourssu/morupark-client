import { lazy } from '@stackflow/react/future';

import type { ActivityName } from '@/stackflow/metadata';
import type { ActivityComponentType } from '@/utils/stackflow';

export const routes: Record<ActivityName, ActivityComponentType<any>> = {
  root: lazy(() =>
    import('@/pages/Root').then((module) => ({
      default: module.RootActivity,
    })),
  ),
  waitlist: lazy(() =>
    import('@/pages/Waitlist').then((module) => ({
      default: module.WaitlistActivity,
    })),
  ),
};

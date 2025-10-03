import { z } from 'zod/v4';

import type { Prettify } from '@/utils/type';

type ActivityDescriptionItem = {
  schema: z.ZodObject;
  url: string;
};

export const activityDescription = {
  root: {
    schema: z.object({}),
    url: '/',
  },
  waitlist: {
    schema: z.object({}),
    url: '/waitlist',
  },
} as const satisfies Record<string, ActivityDescriptionItem>;

export type ActivityName = keyof typeof activityDescription;

export type ActivityParams<T extends ActivityName> = Prettify<
  z.output<(typeof activityDescription)[T]['schema']>
>;

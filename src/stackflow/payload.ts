/* eslint-disable @typescript-eslint/naming-convention */

type noopPayload = never;

// Todo: type driven from ActivityName?
export type ActivityNameWithPayload = {
  root: noopPayload;
  waitlist: noopPayload;
};

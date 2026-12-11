export type System = {
  id: number;
  title: string;
  /** Industry / domain shown as a chip */
  domain: string;
  /** One short line about what it is */
  summary: string;
  /** Optional extra facts, e.g. "Client + Admin" */
  scope?: string;
};

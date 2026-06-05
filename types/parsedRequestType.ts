export type parsedRequest = {
  method: string;
  path: string;
  protocol: string;
  headers: Record<string, string>;
};

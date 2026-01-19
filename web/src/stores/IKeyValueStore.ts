/* eslint-disable @typescript-eslint/no-explicit-any */
export interface IKeyValueStore {
  get(key: string): string | null;
  set(key: string, value: any): void;
  remove(key: string): void;
}

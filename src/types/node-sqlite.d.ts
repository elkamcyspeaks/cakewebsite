// Minimal types for Node's built-in SQLite module (node:sqlite).
// The installed @types/node version does not include them yet.
declare module "node:sqlite" {
  export class DatabaseSync {
    constructor(location: string);
    exec(sql: string): void;
    prepare(sql: string): {
      all(...params: unknown[]): unknown[];
      get(...params: unknown[]): unknown;
      run(...params: unknown[]): {
        changes: number | bigint;
        lastInsertRowid: number | bigint;
      };
    };
    close(): void;
  }
}

// utils/csv.ts
import { stringify } from 'csv-stringify';

export const toCSV = <T extends Record<string, any>>(
  data: T[],
  columns?: { key: keyof T; header: string }[],
): Promise<string> =>
  new Promise((resolve, reject) => {
    stringify(
      data,
      {
        header: true,
        columns: columns?.map((c) => ({
          key: c.key as string,
          header: c.header,
        })),
      },
      (err, output) => {
        if (err) reject(err);
        else resolve(output);
      },
    );
  });

import type { FieldError, FieldErrors, FieldValues, Resolver } from 'react-hook-form';
import type { z } from 'zod';

export function zodResolver<TValues extends FieldValues>(schema: z.ZodType<TValues>): Resolver<TValues> {
  return async (values) => {
    const result = schema.safeParse(values);
    if (result.success) return { values: result.data, errors: {} };
    const errors = result.error.issues.reduce<Record<string, FieldError>>((accumulator, issue) => {
      const key = String(issue.path[0] ?? 'root');
      if (!accumulator[key]) accumulator[key] = { type: issue.code, message: issue.message };
      return accumulator;
    }, {});
    return { values: {} as Record<string, never>, errors: errors as FieldErrors<TValues> };
  };
}

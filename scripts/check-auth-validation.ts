import { registrationFormSchema, registrationRequestSchema } from '../src/validation/auth';

const valid = { username: 'player_01', email: 'player@example.com', password: 'abcdef', terms: true };
const checks = [
  ['optional phone omitted', registrationRequestSchema.safeParse(valid).success, true],
  ['optional phone blank', registrationFormSchema.safeParse({ ...valid, phone: '' }).success, true],
  ['formatted phone accepted', registrationFormSchema.safeParse({ ...valid, phone: '+91 98765-43210' }).success, true],
  ['invalid phone rejected', registrationFormSchema.safeParse({ ...valid, phone: '123' }).success, false],
  ['separator-only phone rejected', registrationFormSchema.safeParse({ ...valid, phone: '+1------2' }).success, false],
  ['invalid username rejected', registrationFormSchema.safeParse({ ...valid, username: 'bad name', phone: '' }).success, false],
  ['six-character password accepted', registrationFormSchema.safeParse({ ...valid, phone: '' }).success, true],
  ['five-character password rejected', registrationFormSchema.safeParse({ ...valid, password: 'abcde', phone: '' }).success, false],
  ['simple password accepted', registrationFormSchema.safeParse({ ...valid, password: '!!!!!!', phone: '' }).success, true],
  ['terms required', registrationFormSchema.safeParse({ ...valid, terms: false, phone: '' }).success, false]
] as const;

for (const [name, actual, expected] of checks) {
  if (actual !== expected) throw new Error(`Validation check failed: ${name}`);
  console.log(`PASS ${name}`);
}

import type { Attributes } from './Tag.js';

export type Template = Record<string, string | number>;

export type InputOptions = Attributes & { as?: 'input' | 'textarea' };

export type Field =
  | { kind: 'input'; name: string; value: string; attributes: Attributes }
  | { kind: 'textarea'; name: string; value: string; attributes: Attributes }
  | { kind: 'submit'; value: string };

export default class FormBuilder {
  readonly fields: Field[] = [];

  constructor(readonly template: Template) {}

  input(name: string, options: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }
    const { as = 'input', ...attributes } = options;
    const value = String(this.template[name]);
    this.fields.push({ kind: as, name, value, attributes });
  }

  submit(value = 'Save'): void {
    this.fields.push({ kind: 'submit', value });
  }
}

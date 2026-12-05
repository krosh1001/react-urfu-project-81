import type { Attributes } from './Tag.js';

export type Template = Record<string, string | number>;

export type InputOptions = {
  as?: 'input' | 'textarea';
  label?: string;
  labelHtml?: Attributes;
  [attribute: string]: string | number | Attributes | undefined;
};

type Control = {
  name: string;
  value: string;
  label: string;
  labelAttributes: Attributes;
  attributes: Attributes;
};

export type Field =
  | ({ kind: 'input' } & Control)
  | ({ kind: 'textarea' } & Control)
  | { kind: 'submit'; value: string };

const capitalize = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);

export default class FormBuilder {
  readonly fields: Field[] = [];

  constructor(readonly template: Template) {}

  input(name: string, options: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }
    const { as = 'input', label = capitalize(name), labelHtml = {}, ...attributes } = options;
    this.fields.push({
      kind: as,
      name,
      value: String(this.template[name]),
      label,
      labelAttributes: labelHtml,
      attributes: attributes as Attributes,
    });
  }

  submit(value = 'Save'): void {
    this.fields.push({ kind: 'submit', value });
  }
}

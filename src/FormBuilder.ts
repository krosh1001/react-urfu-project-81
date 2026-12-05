export type Template = Record<string, string | number>;

export default class FormBuilder {
  constructor(readonly template: Template) {}
}

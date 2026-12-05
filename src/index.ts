import FormBuilder, { type Template } from './FormBuilder.js';
import renderForm from './render.js';
import Tag, { type Attributes } from './Tag.js';

export { Tag };

export type FormOptions = Attributes & {
  url?: string;
  method?: string;
};

export default class HexletCode {
  static formFor(
    template: Template,
    options: FormOptions = {},
    build: (form: FormBuilder) => void = () => {},
  ): string {
    const { url = '#', method = 'post', ...rest } = options;
    const builder = new FormBuilder(template);
    build(builder);
    return renderForm({ method, action: url, ...rest }, builder.fields);
  }
}

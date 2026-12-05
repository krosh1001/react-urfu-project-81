import type { Field } from './FormBuilder.js';
import Tag, { type Attributes } from './Tag.js';

const textareaDefaults: Attributes = { cols: 20, rows: 40 };

const renderField = (field: Field): string => {
  if (field.kind === 'submit') {
    return new Tag('input', { type: 'submit', value: field.value }).toString();
  }
  const label = new Tag(
    'label',
    { for: field.name, ...field.labelAttributes },
    field.label,
  ).toString();
  const control =
    field.kind === 'textarea'
      ? new Tag(
          'textarea',
          { ...textareaDefaults, ...field.attributes, name: field.name },
          field.value,
        )
      : new Tag('input', {
          name: field.name,
          type: 'text',
          value: field.value,
          ...field.attributes,
        });
  return `${label}${control.toString()}`;
};

const renderForm = (attributes: Attributes, fields: Field[]): string =>
  new Tag('form', attributes, fields.map(renderField).join('')).toString();

export default renderForm;

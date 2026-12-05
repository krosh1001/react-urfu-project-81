export type Attributes = Record<string, string | number>;

const singleTags = new Set(['br', 'hr', 'img', 'input', 'meta', 'link']);

export default class Tag {
  constructor(
    private readonly name: string,
    private readonly attributes: Attributes = {},
    private readonly body = '',
  ) {}

  toString(): string {
    const attrs = Object.entries(this.attributes)
      .map(([key, value]) => ` ${key}="${value}"`)
      .join('');
    const opening = `<${this.name}${attrs}>`;
    if (singleTags.has(this.name)) {
      return opening;
    }
    return `${opening}${this.body}</${this.name}>`;
  }
}

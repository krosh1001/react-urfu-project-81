import Tag from './Tag.js';

export { Tag };

export default class HexletCode {
  static formFor(): string {
    return new Tag('form', { action: '#', method: 'post' }).toString();
  }
}

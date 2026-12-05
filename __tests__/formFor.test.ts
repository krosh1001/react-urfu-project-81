import { describe, expect, test } from 'vitest';
import HexletCode from '../src/index.js';

const template = { name: 'rob', job: 'hexlet', gender: 'm' };

describe('formFor', () => {
  test('empty form with defaults', () => {
    const form = HexletCode.formFor(template, {}, () => {});
    expect(form).toBe('<form action="#" method="post"></form>');
  });

  test('empty form with url', () => {
    const form = HexletCode.formFor(template, { url: '/users' }, () => {});
    expect(form).toBe('<form action="/users" method="post"></form>');
  });

  test('empty form with method', () => {
    const form = HexletCode.formFor(template, { url: '/users', method: 'get' }, () => {});
    expect(form).toBe('<form action="/users" method="get"></form>');
  });
});

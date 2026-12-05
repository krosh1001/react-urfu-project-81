import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import HexletCode from '../src/index.js';

const readFixture = (name: string): string =>
  readFileSync(new URL(`../__fixtures__/${name}`, import.meta.url), 'utf-8').trim();

const template = { name: 'rob', job: 'hexlet', gender: 'm' };

describe('formFor', () => {
  test('empty form with defaults', () => {
    const form = HexletCode.formFor(template, {}, () => {});
    expect(form).toBe('<form method="post" action="#"></form>');
  });

  test('empty form with url', () => {
    const form = HexletCode.formFor(template, { url: '/users' }, () => {});
    expect(form).toBe('<form method="post" action="/users"></form>');
  });

  test('empty form with method', () => {
    const form = HexletCode.formFor(template, { url: '/users', method: 'get' }, () => {});
    expect(form).toBe('<form method="get" action="/users"></form>');
  });

  test('input and textarea fields', () => {
    const form = HexletCode.formFor(template, { method: 'post' }, (f) => {
      f.input('name');
      f.input('job', { as: 'textarea' });
    });
    expect(form).toBe(readFixture('fields.html'));
  });

  test('fields with extra attributes', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('name', { class: 'user-input' });
      f.input('job');
    });
    expect(form).toBe(readFixture('fieldsWithAttributes.html'));
  });

  test('textarea with overridden defaults', () => {
    const form = HexletCode.formFor(template, { url: '#' }, (f) =>
      f.input('job', { as: 'textarea', rows: 50, cols: 50 }),
    );
    expect(form).toBe(readFixture('textareaCustomSize.html'));
  });

  test('submit with default value', () => {
    const form = HexletCode.formFor(template, { method: 'post' }, (f) => {
      f.input('name');
      f.input('job', { as: 'textarea' });
      f.submit();
    });
    expect(form).toBe(readFixture('submitDefault.html'));
  });

  test('submit with custom value', () => {
    const form = HexletCode.formFor(template, { method: 'post' }, (f) => {
      f.input('name');
      f.input('job', { as: 'textarea' });
      f.submit('Wow');
    });
    expect(form).toBe(readFixture('submitCustom.html'));
  });

  test('custom label text and attributes', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('name', { label: 'User', labelHtml: { class: 'form-label', id: 'name-label' } });
      f.submit('Ok');
    });
    expect(form).toBe(readFixture('labelAttributes.html'));
  });

  test('throws on unknown field', () => {
    expect(() =>
      HexletCode.formFor(template, { url: '/users' }, (f) => {
        f.input('name');
        f.input('job', { as: 'textarea' });
        f.input('age');
      }),
    ).toThrow("Field 'age' does not exist in the template.");
  });
});

# Генератор форм на Typescript

[![hexlet-check](https://github.com/krosh1001/react-urfu-project-81/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/krosh1001/react-urfu-project-81/actions)
[![CI](https://github.com/krosh1001/react-urfu-project-81/actions/workflows/ci.yml/badge.svg)](https://github.com/krosh1001/react-urfu-project-81/actions/workflows/ci.yml)

Библиотека, с помощью которой удобно создавать формы в шаблонах сайтов. Она заметно сокращает код описания формы за счет автоматической обработки ошибок и различных контролов.

Учебный проект Хекслета: https://ru.hexlet.io/
Как это должно работать: https://files.hexlet.app/a/100lcl

## Стек

- TypeScript
- Vitest
- oxlint, oxfmt

## Установка

```bash
git clone https://github.com/krosh1001/react-urfu-project-81.git
cd react-urfu-project-81
make install
make build
```

Проверки: `make lint`, `make typecheck`, `make test`, `make test-coverage`.

## Использование

```ts
import HexletCode from '@hexlet/code';

const template = { name: 'rob', job: 'hexlet', gender: 'm' };

HexletCode.formFor(template, { method: 'post' }, (f) => {
  f.input('name');
  f.input('job', { as: 'textarea' });
  f.submit('Wow');
});
// <form method="post" action="#">
//   <label for="name">Name</label>
//   <input name="name" type="text" value="rob">
//   <label for="job">Job</label>
//   <textarea cols="20" rows="40" name="job">hexlet</textarea>
//   <input type="submit" value="Wow">
// </form>

// Кнопка без текста получает значение Save
HexletCode.formFor(template, {}, (f) => f.submit());
// <form method="post" action="#"><input type="submit" value="Save"></form>

// Дополнительные атрибуты поля
HexletCode.formFor(template, {}, (f) => {
  f.input('name', { class: 'user-input' });
});
// <form method="post" action="#"><label for="name">Name</label><input name="name" type="text" value="rob" class="user-input"></form>

// Свой текст и атрибуты метки
HexletCode.formFor(template, {}, (f) => {
  f.input('name', { label: 'User', labelHtml: { class: 'form-label' } });
});
// <form method="post" action="#"><label for="name" class="form-label">User</label><input name="name" type="text" value="rob"></form>

// Переопределение размеров textarea
HexletCode.formFor(template, { url: '/users' }, (f) => {
  f.input('job', { as: 'textarea', rows: 50, cols: 50 });
});
// <form method="post" action="/users"><label for="job">Job</label><textarea cols="50" rows="50" name="job">hexlet</textarea></form>

// Поля нет в шаблоне — ошибка
HexletCode.formFor(template, {}, (f) => f.input('age'));
// Error: Field 'age' does not exist in the template.
```

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.

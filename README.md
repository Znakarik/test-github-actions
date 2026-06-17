# Normalize URL

[![Tests](https://github.com/Znakarik/test-github-actions/actions/workflows/tests.yml/badge.svg?branch=source)](https://github.com/Znakarik/test-github-actions/actions/workflows/tests.yml)

Реализуйте функцию `normalizeUrl(url)` в файле `src/normalizeUrl.js`.

Функция принимает строку с адресом сайта и возвращает нормализованную версию:

- удаляет протокол `http://` или `https://`;
- удаляет префикс `www.`;
- приводит строку к нижнему регистру;
- удаляет слеши в конце адреса.

## Примеры

```js
normalizeUrl('https://www.Hexlet.io/') // 'hexlet.io'
normalizeUrl('HTTP://Example.com/Courses/') // 'example.com/courses'
```

## Проверка

```bash
npm test
```

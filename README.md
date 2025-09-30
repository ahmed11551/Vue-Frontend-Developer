# Учётные записи — Vue 3 + TS + Pinia

Технологии: Vue 3 (Composition API, TypeScript), Pinia, Element Plus, Vite.

## Запуск

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
npm run preview
```

## Описание

- Кнопка "+" добавляет пустую запись в конец списка.
- Валидация при blur у текстовых полей и при изменении селекта.
- Тип LDAP скрывает поле пароля и сохраняет password: null.
- Поле «Метки» парсится в массив объектов: { text: string }, разделитель ;.
- Данные сохраняются в Pinia и в localStorage и восстанавливаются после перезагрузки.

Основные файлы:
- src/stores/accounts.ts — стор и персистенс
- src/components/AccountList.vue, AccountRow.vue — UI формы
- src/App.vue — заголовок, подсказка, кнопка добавления

A small Vue 3 application (Composition API, &lt;script setup&gt;) that:

- loads items and categories from JSON,
- lets users filter items by category and search (with a minimum search length),
- provides an item detail view,
- allows adding and displaying comments for each item (stored in sessionStorage),
- supports internationalization (i18n),
- includes a search modal,
- and supports light/dark theme switching.

The app uses the following state sources:

- Routing – for lang and searchText,
- localStorage – for the selected theme,
- global reactive singletons – for searchText and selectedCategories,
- sessionStorage – for comments (with an option to switch to a JSON file as the source).

The app combines the features of these snippets (find them in my stackblitz.com projects list - https://stackblitz.com/@tomi-h):

- See More Items,
- Show Items By Category,
- Add Comment to the Item,
- Search Modal with I18n,
- Language Switcher,
- Theme Switcher.

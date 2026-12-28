import css from './Filters.module.css';

export default function Filters() {
  return (
    <div className={css.filters}>
      <div className={css.searchWrapper}>
        <input type="text" placeholder="Find the word" className={css.search} />
        <svg className={css.searchIcon}>
          <use href="/sprite.svg#icon-search" />
        </svg>
      </div>
      <div className={css.categoryWrapper}>
        <select name="category" id="category" className={css.category}>
          <option value="">All categories</option>
        </select>
        <svg className={css.toggleIcon}>
          <use href="/sprite.svg#icon-toggleSelect" />
        </svg>
      </div>
    </div>
  );
}

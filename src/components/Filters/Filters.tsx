import css from './Filters.module.css';

export default function Filters() {
  return (
    <div className={css.filters}>
      <div className={css.searchWrapper}>
        <input type="text" placeholder="Find the word" className={css.search} />
        <img src="/search.svg" alt="Search" className={css.searchIcon} />
      </div>
      <div className={css.categoryWrapper}>
        <select name="category" id="category" className={css.category}>
          <option value="">All categories</option>
        </select>
        <img src="/toggleSelect.svg" alt="" className={css.toggleIcon} />
      </div>
    </div>
  );
}

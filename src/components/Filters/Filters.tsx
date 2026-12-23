import css from './Filters.module.css';

export default function Filters() {
  return (
    <div className={css.filters}>
      <div className={css.search}>
        <input type="text" placeholder="Find the word" />
      </div>
      <div className={css.category}>
        <select name="category" id="category">
          <option value="">All categories</option>
        </select>
      </div>
    </div>
  );
}

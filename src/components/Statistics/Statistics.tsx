import css from './Statistics.module.css';

export default function Statistics() {
  return (
    <div className={css.statistics}>
      <p className={css.label}>To study: </p>
      <span className={css.count}>0</span>
    </div>
  );
}

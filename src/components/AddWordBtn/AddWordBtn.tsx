import css from './AddWordBtn.module.css';

export default function AddWordBtn() {
  return (
    <div className={css.addWordWrapper}>
      <p className={css.addWordText}>Add word</p>
      <svg className={css.addWordPlus} width={20} height={20}>
        <use href="/sprite.svg#add-button" />
      </svg>
    </div>
  );
}

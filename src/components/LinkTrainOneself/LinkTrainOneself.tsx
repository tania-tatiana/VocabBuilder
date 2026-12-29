import css from './LinkTrainOneself.module.css';

export default function LinkTrainOneself() {
  return (
    <div className={css.linkTrainOneselfWrapper}>
      <p className={css.linkTrainOneselfText}>Train oneself</p>
      <svg className={css.linkTrainOneself} width={20} height={20}>
        <use href="/sprite.svg#train-link" />
      </svg>
    </div>
  );
}

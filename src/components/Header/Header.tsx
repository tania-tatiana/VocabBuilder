import Logo from '../Logo/Logo';
import css from './Header.module.css';

export default function Header() {
  return (
    <header className={css.headerWrapper}>
      <Logo />
      <div className={css.rightSide}>
        <span>Iryna</span>
        <img src="/public/profile.png" alt="Profile account" />
        <button type="button">
          <img src="/public/burger.png" alt="" />
        </button>
      </div>
    </header>
  );
}

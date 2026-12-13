import Logo from '../Logo/Logo';
import css from './Header.module.css';

export default function Header() {
  return (
    <header className={css.headerWrapper}>
      <Logo />
      <div className={css.rightSide}>
        <span>Iryna</span>
        <img src="/profile.png" alt="Profile account" />
        <button type="button">
          <img src="/burger.png" alt="Burger Menu" />
        </button>
      </div>
    </header>
  );
}

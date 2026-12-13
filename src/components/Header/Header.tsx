import Logo from '../Logo/Logo';
import css from './Header.module.css';

export default function Header() {
  return (
    <header className={css.headerWrapper}>
      <Logo />
      <div className={css.rightSide}>
        <div className={css.profile}>
          <span className={css.userName}>Iryna</span>
          <img
            src="/profile.png"
            alt="Profile account"
            className={css.userAvatar}
            width={36}
            height={36}
          />
        </div>
        <button type="button" className={css.burgerButton}>
          <img src="/burger.png" alt="Burger Menu" width={32} height={22} />
        </button>
      </div>
    </header>
  );
}

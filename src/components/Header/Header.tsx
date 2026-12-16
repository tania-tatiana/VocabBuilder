import { NavLink } from 'react-router-dom';
import Logo from '../Logo/Logo';
import css from './Header.module.css';
import { useDispatch } from 'react-redux';
import { logout } from '../../redux/slices/authSlice';
import type { AppDispatch } from '../../redux/store';
import clsx from 'clsx';
import { useState } from 'react';
import MobileMenu from '../MobileMenu/MobileMenu';

export default function Header() {
  const dispatch = useDispatch<AppDispatch>();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className={css.headerWrapper}>
      <Logo />
      <nav className={css.navHeader}>
        <NavLink
          to="/dictionary"
          className={({ isActive }) =>
            clsx(css.navLink, isActive && css.navLinkActive)
          }
        >
          Dictionary
        </NavLink>
        <NavLink
          to="/recommend"
          className={({ isActive }) =>
            clsx(css.navLink, isActive && css.navLinkActive)
          }
        >
          Recommend
        </NavLink>
        <NavLink
          to="/training"
          className={({ isActive }) =>
            clsx(css.navLink, isActive && css.navLinkActive)
          }
        >
          Training
        </NavLink>
      </nav>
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
        <button
          type="button"
          className={css.burgerButton}
          onClick={() => setIsMenuOpen(true)}
        >
          <img src="/burger.png" alt="Burger Menu" width={32} height={22} />
        </button>
        <div className={css.logout}>
          <button
            type="button"
            onClick={() => dispatch(logout())}
            className={css.textLogout}
          >
            Log out
          </button>{' '}
          <img
            src="/arrow-right.svg"
            alt="Arrow right"
            className={css.arrowLogout}
          />
        </div>
      </div>
      {isMenuOpen && <MobileMenu onClose={() => setIsMenuOpen(false)} />}
    </header>
  );
}

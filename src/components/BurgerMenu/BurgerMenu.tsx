import clsx from 'clsx';
import { useDispatch } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { logout } from '../../redux/slices/authSlice';
import css from './BurgerMenu.module.css';
import type { AppDispatch } from '../../redux/store';

export default function BurgerMenu({ onClose }: { onClose: () => void }) {
  const dispatch = useDispatch<AppDispatch>();
  return (
    <div className={css.modal}>
      <div className={css.profile}>
        <span className={css.userName}>Iryna</span>
        <img
          src="/profileModal.svg"
          alt="Profile account"
          className={css.userAvatar}
          width={36}
          height={36}
        />
      </div>
      <button onClick={onClose} className={css.cross}>
        ✖
      </button>
      <div className={css.navAndLogout}>
        <nav className={css.modalNav}>
          <NavLink
            onClick={onClose}
            to="/dictionary"
            className={({ isActive }) =>
              clsx(css.modalLink, isActive && css.modalLinkActive)
            }
          >
            Dictionary
          </NavLink>
          <NavLink
            onClick={onClose}
            to="/recommend"
            className={({ isActive }) =>
              clsx(css.modalLink, isActive && css.modalLinkActive)
            }
          >
            Recommend
          </NavLink>
          <NavLink
            onClick={onClose}
            to="/training"
            className={({ isActive }) =>
              clsx(css.modalLink, isActive && css.modalLinkActive)
            }
          >
            Training
          </NavLink>
        </nav>

        <button
          type="button"
          onClick={() => {
            dispatch(logout());
            onClose();
          }}
          className={css.logout}
        >
          Log out
          <svg className={css.arrowLogout} width="16" height="16">
            <use href="/sprite.svg#icon-arrow-right" />
          </svg>
        </button>
      </div>
      <picture className={css.illustration}>
        <source media="(min-width: 768px)" srcSet="/illustrationTablet.png" />
        <img src="/illustration.png" alt="People reading books" />
      </picture>
    </div>
  );
}

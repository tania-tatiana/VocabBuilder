import clsx from 'clsx';
import { useDispatch } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { logout } from '../../redux/slices/authSlice';
import css from './BurgerMenu.module.css';

export default function MobileMenu({ onClose }: { onClose: () => void }) {
  const dispatch = useDispatch();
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
        <nav className={css.modalHeader}>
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
      <img
        src="/illustration.png"
        alt="People reading books"
        className={css.illustration}
      />
    </div>
  );
}

import AuthBanner from '../../../components/AuthBanner/AuthBanner';
import LoginForm from '../../../components/LoginForm/LoginForm';
import Logo from '../../../components/Logo/Logo';
import css from './LoginPage.module.css';

export default function LoginPage() {
  return (
    <div className={css.page}>
      <div className={css.logoWrap}>
        <Logo />
      </div>

      <div className={css.mainContent}>
        <div className={css.form}>
          <LoginForm />
        </div>
        <div className={css.bannerWrapper}>
          <div className={css.banner}>
            <AuthBanner />
          </div>
          <p className={css.authText}>
            Word · Translation · Grammar · Progress
          </p>
        </div>
      </div>
    </div>
  );
}

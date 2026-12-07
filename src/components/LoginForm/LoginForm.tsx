import { useEffect, useState } from 'react';
import css from './LoginForm.module.css';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import clsx from 'clsx';
import { useDispatch, useSelector } from 'react-redux';
import { clearError, login } from '../../redux/slices/authSlice';
import type { AppDispatch, RootState } from '../../redux/store';
import { Link } from 'react-router-dom';

const validationSchema = Yup.object({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .matches(
      /^(?=.*[0-9])(?=.*[A-Za-z]).{7}$/,
      'The password must consist of 6 English letters and 1 number'
    )
    .required('Password is required'),
});

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch<AppDispatch>();

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema,
    onSubmit: (values) => dispatch(login(values)),
  });

  const error = useSelector((state: RootState) => state.auth.error);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  return (
    <form className={css.form} onSubmit={formik.handleSubmit}>
      <div className={css.text}>
        <h1 className={css.title}>Login</h1>
        <p className={css.subtitle}>
          Please enter your login details to continue using our service:
        </p>
      </div>

      <div className={css.inputs}>
        <div className={css.inputWrap}>
          <input
            type="text"
            className={clsx(
              css.input,
              formik.touched.email && formik.errors.email && css.inputError,
              formik.touched.email && !formik.errors.email && css.inputSuccess
            )}
            placeholder="Email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.email && formik.errors.email ? (
            <div className={css.errorWrapper}>
              <svg className={css.iconError} width={16} height={16}>
                <use href="/sprite.svg#icon-warning-field" />
              </svg>

              <p className={css.error}>Error email</p>
            </div>
          ) : (
            formik.touched.email &&
            !formik.errors.email && (
              <div className={css.successWrapper}>
                <svg className={css.iconSuccess} width={16} height={16}>
                  <use href="/sprite.svg#icon-success-field" />
                </svg>

                <p className={css.success}>Success email</p>
              </div>
            )
          )}
        </div>
        <div className={css.inputWrap}>
          <input
            type={showPassword ? 'text' : 'password'}
            className={clsx(
              css.input,
              formik.touched.password &&
                formik.errors.password &&
                css.inputError,
              formik.touched.password &&
                !formik.errors.password &&
                css.inputSuccess
            )}
            placeholder="Password"
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.password && formik.errors.password ? (
            <div className={css.errorWrapper}>
              <svg className={css.iconError} width={16} height={16}>
                <use href="/sprite.svg#icon-warning-field" />
              </svg>

              <p className={css.error}>Error password</p>
            </div>
          ) : (
            formik.touched.password &&
            !formik.errors.password && (
              <div className={css.successWrapper}>
                <svg className={css.iconSuccess} width={16} height={16}>
                  <use href="/sprite.svg#icon-success-field" />
                </svg>

                <p className={css.success}>Success passsword</p>
              </div>
            )
          )}
          <button
            type="button"
            className={css.eyeBtn}
            onClick={() => setShowPassword((prev) => !prev)}
          >
            <svg className={css.icon} width={20} height={20}>
              <use
                href={
                  showPassword
                    ? '/sprite.svg#icon-eye'
                    : '/sprite.svg#icon-eye-off'
                }
              />
            </svg>
          </button>
        </div>
      </div>
      <div className={css.buttons}>
        {error && <p className={css.apiError}>{error}</p>}
        <button type="submit" className={css.login}>
          Login
        </button>
        <Link to="/register" className={css.register}>
          Register
        </Link>
      </div>
    </form>
  );
}

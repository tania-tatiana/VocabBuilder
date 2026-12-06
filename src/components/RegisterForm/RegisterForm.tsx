import { useState } from 'react';
import css from './RegisterForm.module.css';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import clsx from 'clsx';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../../redux/slices/authSlice';
import type { AppDispatch, RootState } from '../../redux/store';
import { Link } from 'react-router-dom';

const validationSchema = Yup.object({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .required('Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .matches(
      /^(?=.*[0-9])(?=.*[A-Za-z]).{7}$/,
      'The password must consist of 6 English letters and 1 number'
    )
    .required('Password is required'),
});

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch<AppDispatch>();

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '' },
    validationSchema,
    onSubmit: (values) => dispatch(register(values)),
  });

  const error = useSelector((state: RootState) => state.auth.error);

  return (
    <form className={css.form} onSubmit={formik.handleSubmit}>
      <div className={css.text}>
        <h1 className={css.title}>Register</h1>
        <p className={css.subtitle}>
          To start using our services, please fill out the registration form
          below. All fields are mandatory:
        </p>
      </div>

      <div className={css.inputs}>
        <div className={css.inputWrap}>
          <input
            type="text"
            className={clsx(
              css.input,
              formik.touched.name && formik.errors.name && css.inputError,
              formik.touched.name && !formik.errors.name && css.inputSuccess
            )}
            placeholder="Name"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.touched.name && formik.errors.name ? (
            <div className={css.errorWrapper}>
              <svg className={css.iconError} width={16} height={16}>
                <use href="/sprite.svg#icon-warning-field" />
              </svg>

              <p className={css.error}>Error name</p>
            </div>
          ) : (
            formik.touched.name &&
            !formik.errors.name && (
              <div className={css.successWrapper}>
                <svg className={css.iconSuccess} width={16} height={16}>
                  <use href="/sprite.svg#icon-success-field" />
                </svg>
                <p className={css.success}>Success name</p>
              </div>
            )
          )}
        </div>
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
        <button type="submit" className={css.register}>
          Register
        </button>
        <Link to="/login" className={css.login}>
          Login
        </Link>
      </div>
    </form>
  );
}

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Register.module.css';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState<Partial<typeof form & { general: string }>>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: '', general: '' }));
  };

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!form.name.trim()) newErrors.name = 'Informe seu nome.';
    if (!form.email.includes('@')) newErrors.email = 'E-mail inválido.';
    if (form.password.length < 6) newErrors.password = 'Mínimo 6 caracteres.';
    if (form.password !== form.confirm) newErrors.confirm = 'As senhas não coincidem.';
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length) { setErrors(validation); return; }

    setLoading(true);
    try {
      await register({ name: form.name, email: form.email, password: form.password });
      navigate('/dashboard');
    } catch (err: any) {
      setErrors({ general: err.message });
    } finally {
      setLoading(false);
    }
  };

  const fields: { name: keyof typeof form; label: string; type: string; placeholder: string }[] = [
    { name: 'name',     label: 'Nome completo', type: 'text',     placeholder: 'João Silva'          },
    { name: 'email',    label: 'E-mail',         type: 'email',    placeholder: 'voce@exemplo.com'    },
    { name: 'password', label: 'Senha',          type: 'password', placeholder: '••••••••'            },
    { name: 'confirm',  label: 'Confirmar senha', type: 'password', placeholder: '••••••••'           },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.left}>
        <div className={styles.brand}>
          <span className={styles.brandMark}>⬡</span>
          <span className={styles.brandName}>Nexus</span>
        </div>
        <div className={styles.tagline}>
          <h1>Comece sua<br />jornada.</h1>
          <p>Crie sua conta em segundos.</p>
        </div>
        <div className={styles.steps}>
          {['Cadastre-se', 'Configure seu perfil', 'Comece a usar'].map((s, i) => (
            <div key={i} className={styles.step}>
              <span className={styles.stepNum}>{i + 1}</span>
              <span>{s}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.card}>
          <h2 className={styles.title}>Criar conta</h2>
          <p className={styles.subtitle}>
            Já tem uma conta?{' '}
            <Link to="/login" className={styles.link}>Entrar</Link>
          </p>

          <form onSubmit={handleSubmit} className={styles.form}>
            {fields.map(f => (
              <div key={f.name} className={styles.field}>
                <label htmlFor={f.name}>{f.label}</label>
                <input
                  id={f.name}
                  name={f.name}
                  type={f.type}
                  placeholder={f.placeholder}
                  value={form[f.name]}
                  onChange={handleChange}
                  className={errors[f.name] ? styles.inputError : ''}
                />
                {errors[f.name] && <span className={styles.fieldError}>{errors[f.name]}</span>}
              </div>
            ))}

            {errors.general && <p className={styles.errorMsg}>{errors.general}</p>}

            <button type="submit" className={styles.btn} disabled={loading}>
              {loading ? <span className={styles.spinner} /> : 'Criar conta'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;

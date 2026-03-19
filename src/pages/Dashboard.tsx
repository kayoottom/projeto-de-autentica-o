import React from 'react';
import { useAuth } from '../context/AuthContext';
import styles from './Dashboard.module.css';

const stats = [
  { label: 'Projetos ativos', value: '12', delta: '+3 este mês' },
  { label: 'Tarefas concluídas', value: '84', delta: '+17 esta semana' },
  { label: 'Colaboradores', value: '5', delta: 'equipe atual' },
];

const Dashboard = () => {
  const { user, logout } = useAuth();

  const initials = user?.name
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() ?? '?';

  return (
    <div className={styles.page}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <span className={styles.brandMark}>⬡</span>
          <span>Nexus</span>
        </div>

        <nav className={styles.nav}>
          {['Dashboard', 'Projetos', 'Tarefas', 'Equipe', 'Configurações'].map((item, i) => (
            <button
              key={item}
              className={`${styles.navItem} ${i === 0 ? styles.navActive : ''}`}
            >
              {item}
            </button>
          ))}
        </nav>

        <button onClick={logout} className={styles.logoutBtn}>
          Sair
        </button>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.greeting}>
              Olá, {user?.name.split(' ')[0]} 👋
            </h1>
            <p className={styles.date}>
              {new Date().toLocaleDateString('pt-BR', {
                weekday: 'long', day: 'numeric', month: 'long'
              })}
            </p>
          </div>
          <div className={styles.avatar}>{initials}</div>
        </header>

        <section className={styles.statsGrid}>
          {stats.map(s => (
            <div key={s.label} className={styles.statCard}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
              <span className={styles.statDelta}>{s.delta}</span>
            </div>
          ))}
        </section>

        <section className={styles.content}>
          <div className={styles.panel}>
            <h2>Atividade recente</h2>
            <ul className={styles.activityList}>
              {[
                'Você entrou na plataforma.',
                'Bem-vindo ao Nexus!',
                'Conta criada com sucesso.',
              ].map((a, i) => (
                <li key={i} className={styles.activityItem}>
                  <span className={styles.dot} />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.panel}>
            <h2>Seu perfil</h2>
            <div className={styles.profileInfo}>
              <div className={styles.profileRow}>
                <span className={styles.profileLabel}>Nome</span>
                <span>{user?.name}</span>
              </div>
              <div className={styles.profileRow}>
                <span className={styles.profileLabel}>E-mail</span>
                <span>{user?.email}</span>
              </div>
              <div className={styles.profileRow}>
                <span className={styles.profileLabel}>ID</span>
                <span className={styles.profileId}>{user?.id}</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;

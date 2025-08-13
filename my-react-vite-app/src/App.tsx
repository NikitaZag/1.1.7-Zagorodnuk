import styles from './App.module.scss';
import logo from '/src/assets/react.svg'

function App() {
  return (
    <div className={styles.header}>
      <h1>React + Vite </h1>
      <img src={logo} alt="React Logo" />
    </div>
  );
}

export default App;
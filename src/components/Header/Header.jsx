import {formatDate} from '../../helpers/formatDate.js'
import styles from './styles.module.css'

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <img className={styles.logo} src="/favicon.svg" alt="" aria-hidden="true" />
        <h1 className={styles.title}>Relic News</h1>
      </div>
      <p className={styles.date}>{formatDate(new Date())}</p>
    </header>
  )
  }

export default Header

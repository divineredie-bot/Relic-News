import styles from './styles.module.css'
import {formatTimeAgo} from "../../helpers/formatTimeAgo.js";

const Image = ({image}) => {
  return (
   <div className={styles.imageWrapper}>
     {image ? <img src={image} className={styles.image} alt="image" /> : null}
   </div>
  )
  }

export default Image

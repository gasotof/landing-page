import styles from "./Header.module.css"

const Header = () => {
    return(
        <div className={styles.header}>
            <h2 className={styles['header-title']}><a href="#">Honda Motorcycles</a></h2>
            <ul className={styles['menu-elements']}>
                <li><a href="#" className={styles.element}>Home</a></li>
                <li><a href="#" className={styles.element}>About</a></li>
                <li><a href="#" className={styles.element}>Services</a></li>
                <li><a href="#" className={styles.element}>Contact</a></li>
            </ul>
        </div>
    )
};

export default Header;
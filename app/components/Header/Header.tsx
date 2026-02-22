import Link from "next/link"
import styles from './Header.module.scss'

const Header = () => {
    return (
        <div className={styles.headerBackground}>
            <div className={styles.header}>
                <Link href="/"><h1>SMART GOALS APP</h1></Link>
                <ul className={styles.navLinks}>
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/goal-01">Goal 01</Link></li>
                    <li><Link href="/goal-02">Goal 02</Link></li>
                </ul>
            </div>
        </div>
    )
}

export default Header
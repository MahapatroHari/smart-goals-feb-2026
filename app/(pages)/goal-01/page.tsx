import styles from './page.module.scss'
import ClientWrapper from './ClientWrapper'

const page = () => {
    return (
        <div className={styles.page}>
            <div className={styles.heroBanner}>
                <div className={`container ${styles.bannerContent}`} >
                    <div className={styles.textContent}>
                        <h1>Goal 01</h1>
                        <p className={styles.description}>
                            This is a simple implementation of a popup store using Zustand in a Next.js application. The store manages the state of a popup, allowing you to open and close it from any component in your application. By using this store, we can easily manage multiple popups in the future without any hassle. We can extend our store to handle different types of popups by adding more state variables and actions, making it a scalable solution for managing various UI components across our application.
                        </p>
                    </div>

                    <ClientWrapper />
                </div>
            </div>
        </div>
    )
}

export default page
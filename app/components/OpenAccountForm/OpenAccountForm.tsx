import styles from './OpenAccountForm.module.scss'

interface OpenAccountFormProps {
    onClose: () => void;
}

const OpenAccountForm = ({ onClose }: OpenAccountFormProps) => {
    return (
        <div className={styles.overlay}>
            <div className={styles.openAccountForm}>
                <h2 className={styles.formTitle}>Open an Account</h2>
                <form className={styles.form}>
                    <div className={styles.formGroup}>
                        <label htmlFor="name">Name</label>
                        <input className={styles.formInput} type="text" id="name" name="name" required />
                    </div>
                    <div className={styles.formGroup}>
                        <label htmlFor="email">Email</label>
                        <input className={styles.formInput} type="email" id="email" name="email" required />
                    </div>
                    <div className={styles.formGroup}>
                        <label htmlFor="phone">Phone Number</label>
                        <input className={styles.formInput} type="tel" id="phone" name="phone" required />
                    </div>
                    <button className={styles.submitButton} type="submit">Open Account</button>
                </form>
                <div className={styles.closeBtn} onClick={onClose}>&times;</div>
            </div>
        </div>
    )
}

export default OpenAccountForm
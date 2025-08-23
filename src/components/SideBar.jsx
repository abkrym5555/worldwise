import styles from "./Sidebar.module.css";
import Logo from "./Logo";
import AppNav from "./AppNav";
function SideBar() {
  return (
    <div className={styles.sidebar}>
      <Logo />
      <AppNav />
      <p>list of country</p>
      <footer className={styles.footer}>
        <p className={styles.copyright}>
          &copy;Copy right {new Date().getFullYear()} by world wise
        </p>
      </footer>
    </div>
  );
}

export default SideBar;

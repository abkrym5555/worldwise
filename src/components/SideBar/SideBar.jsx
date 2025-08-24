import styles from "./Sidebar.module.css";
import Logo from "../Logo/Logo";
import AppNav from "../AappNav/AppNav";
import { Outlet } from "react-router-dom";
function SideBar() {
  return (
    <div className={styles.sidebar}>
      <Logo />
      <AppNav />

      <Outlet />

      <footer className={styles.footer}>
        <p className={styles.copyright}>
          &copy;Copy right {new Date().getFullYear()} by world wise
        </p>
      </footer>
    </div>
  );
}

export default SideBar;

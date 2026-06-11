import styles from '../../modules/dashboard/Index.module.css';
import { Link, Outlet } from 'react-router-dom';
import { FaHouse } from "react-icons/fa6";
import { FaSearch, FaRegEdit } from "react-icons/fa";
import { TiDocumentAdd } from "react-icons/ti";
import { MdDelete } from "react-icons/md";

export default function Dashboard()
{
    return (
        <div className={styles.dashboardLayout}>
            <aside>
                <img className={styles.logo} src="../../../assets/img/icon.png" alt="logo"></img>
                
                <ul className={styles.menu}>
                    <li className={styles.menuItem}>
                        <Link to="/dashboard/get">
                            <FaHouse className={styles.icon} />
                            <h5>CONSULTAR</h5>
                        </Link>
                    </li>
                    <li className={styles.menuItem}>
                        <Link to="/dashboard/getbyid">
                            <FaSearch className={styles.icon}/>
                            <h5>CONSULTAR POR ID</h5>
                        </Link>
                    </li>
                    <li className={styles.menuItem}>
                        <Link to="/dashboard/post">
                            <TiDocumentAdd className={styles.icon}/>
                            <h5>AGREGAR</h5>
                        </Link>
                    </li>
                    <li className={styles.menuItem}>
                        <Link to="/dashboard/put">
                            <FaRegEdit className={styles.icon}/>
                            <h5>MODIFICAR</h5>
                        </Link>
                    </li>
                    <li className={styles.menuItem}>
                        <Link to="/dashboard/delete">
                            <MdDelete className={styles.icon}/>
                            <h5>ELIMINAR</h5>
                        </Link>
                    </li>
                </ul>
            </aside>
            <main>
                <h1>Dashboard</h1>

                <div className={styles.contenidoPagina}>
                    <Outlet></Outlet>
                </div>
            </main>
        </div>
    )
}
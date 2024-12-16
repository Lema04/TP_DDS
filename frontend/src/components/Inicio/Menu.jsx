import { Link } from 'react-router-dom';
import './styles.css';
import imagenes from "../../assets/imagenes"
export function Menu() {
    return (
        <>
            <div className="container_app menu my-3">
                <header>
                    <h1><ion-icon name="airplane"></ion-icon><strong>Menu Principal</strong><ion-icon name="airplane"></ion-icon></h1>
                </header>
                <hr />
                <h2><strong>Bienvenido</strong></h2>
                <p><strong>Gracias por contar con nosotros</strong></p>
                <img src={imagenes.img2} alt="Avion"  className='imagen'/>
            </div>
        </>
    )
}
``
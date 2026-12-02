import cuceiLogo from "../img/cucei.png";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <img src={cuceiLogo} alt="Escudo CUCEI" className="footer-logo" />
        <div className="footer-info">
          <p><strong>Universidad de Guadalajara</strong> — Centro Universitario de Ciencias Exactas e Ingenierías (CUCEI)</p>
          <p><strong>Alumno:</strong> [Anahí Ramírez Llamas] | <strong>Código:</strong> [323002868]</p>
          <p><strong>Carrera:</strong> [Ingeniería Informática] | <strong>Materia:</strong> Desarrollo de aplicaciones web en la nube y móviles</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
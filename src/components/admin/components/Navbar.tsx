import "../CSS/admin.css";

interface Props {
  titulo: string;
}

const Navbar = ({
  titulo,
}: Props) => {

  return (

    <div className="navbarAdmin">

      <h2>{titulo}</h2>

      <div className="adminUser">

        <span>
          Administrador
        </span>

      </div>

    </div>
  );
};

export default Navbar;
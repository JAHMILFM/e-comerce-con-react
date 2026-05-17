import "../CSS/admin.css";
interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  categoria: string;
}

interface Props {
  productos: Producto[];
}

const TablaProductos = ({ productos }: Props) => {
  return (
    <table className="tablaProductos">
      <thead>
        <tr>
          <th>ID</th>
          <th>Producto</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Categoria</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {productos.map((producto) => (
          <tr key={producto.id}>
            <td>{producto.id}</td>
            <td>{producto.nombre}</td>
            <td>S/ {producto.precio}</td>
            <td>{producto.stock}</td>
            <td>{producto.categoria}</td>

            <td>
              <button className="btnEditar">Editar</button>
              <button className="btnEliminar">Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TablaProductos;
import "../CSS/admin.css";
interface Props {
  title: string;
  value: string;
  icon: string;
}

const CardDashboard = ({ title, value, icon }: Props) => {
  return (
    <div className="cardDashboard">
      <div>
        <p>{title}</p>
        <h2>{value}</h2>
      </div>

      <span>{icon}</span>
    </div>
  );
};

export default CardDashboard;
import propTypes from "prop-types";
function Card({
  id,
  name,
  quantity,
  date,
  type,
  onIncrease,
  onDecrease,
  onDelete,
}) {
  function calculateDaysLeft() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiry = new Date(date);
    expiry.setHours(0, 0, 0, 0);
    const difference = expiry.getTime() - today.getTime();
    return Math.ceil(difference / (1000 * 60 * 60 * 24));
  }
  const daysLeft = calculateDaysLeft();
  return (
    <div className="card">
      <div className="product-image"> 🥫</div>
      <h4>{name}</h4>
      <div className="quantity-control">
        <button onClick={() =>onDecrease(id)}>−</button>
        <span>{quantity}</span>
        <button onClick={() => onIncrease(id) }>+</button>
      </div>
      <div className="cardinfo">
        <span className="days">{daysLeft} days left</span>
        <span className="type">{type}</span>
      </div>
      <p>Expiry:{" "}{new Date(date).toLocaleDateString( "en-IN" )}</p>
      <button className="delete-btn" onClick={() => onDelete(id)}> Delete</button>
    </div>
  );
}
Card.propTypes = {
  id: propTypes.number,
  name: propTypes.string,
  quantity: propTypes.number,
  date: propTypes.string,
  type: propTypes.string,
  onIncrease: propTypes.func,
  onDecrease: propTypes.func,
  onDelete: propTypes.func,
};

export default Card;
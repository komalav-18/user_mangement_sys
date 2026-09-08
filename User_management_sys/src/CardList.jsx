import Card from "./Card";
function CardList({ products, setProducts,}) {
  function handleIncrease(id) { setProducts(
      (previousProducts) => previousProducts.map((product) => product.id === id ? {
        ...product,quantity:Number(product.quantity) + 1,}: product)
    );
  }
  function handleDecrease(id) {
    const product = products.find((product) => product.id === id);
    if (!product) {
      return;
    }
    if (
      Number(product.quantity) === 1
    ) {
      const confirmRemove = window.confirm(`You are about to use the last ${product.name}. This will remove it from your fridge. Continue?`);
      if (!confirmRemove) {
        return;
      }
      setProducts((previousProducts) => previousProducts.filter(
            (product) => product.id !== id
          )
      );
      return;
    }
    const confirmDecrease = window.confirm(`Reduce ${product.name} quantity from ${product.quantity} to ${Number(product.quantity) - 1}?`);
    if (!confirmDecrease) {
      return;
    }
    setProducts((previousProducts) =>
        previousProducts.map((product) =>product.id === id? {
          ...product,quantity:Number(product.quantity) - 1,}: product)
    );
  }
  function handleDelete(id) {
    const product = products.find((product) => product.id === id);
    if (!product) {
      return;
    }
    const confirmDelete = window.confirm(`Are you sure you want to completely remove ${product.name} from your fridge?`);
    if (!confirmDelete) {
      return;
    }
    setProducts((previousProducts) => previousProducts.filter((product) => product.id !== id)
    );
  }
  if (products.length === 0) {
    return (
      <div className="empty-fridge">
        <h2>🧊 Your fridge is empty</h2>
        <p>Add some products to your fridge.</p>
      </div>
    );
  }
  return (
    <div className="card-container">
      {products.map((product) => (
        <Card key={product.id} id={product.id} name={product.name} quantity={Number(product.quantity)} date={product.date} type={product.type}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
        onDelete={handleDelete}/>))}
    </div>
  );
}
export default CardList;
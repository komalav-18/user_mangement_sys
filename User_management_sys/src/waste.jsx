import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function WasteGraph({ wasteProducts }) {
  const categoryTotals = {};
  wasteProducts.forEach((product) => {
    if (categoryTotals[product.type]) {
      categoryTotals[product.type] += product.quantity;
    } else {
      categoryTotals[product.type] = product.quantity;
    }
  });
  const data = Object.keys(categoryTotals).map((category) => ({
    category: category,
    quantity: categoryTotals[category],
  }));
  return (
    <div className="waste-chart">
      <h2>Waste Overview</h2>
      {data.length === 0 ? (
        <p>No waste products yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="quantity" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default WasteGraph;

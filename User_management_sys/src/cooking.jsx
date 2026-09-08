import Sidebar from "./Sidebar";
function Cooking() {
  return (
    <div className="cookingsection">
      <h1>Cooking Suggestions</h1>
      <p>Recipes using what's in your fridge — prioritizing expiring items</p>
      <table className="recipe-table">
        <thead>
          <tr>
            <th>Recipe</th>
            <th>Time</th>
            <th>Difficulty</th>
            <th>Ingredients From Fridge</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <span className="recipe-icon"></span>Cheesy Broccoli Pasta
            </td>
            <td>25 mins</td>
            <td>
              <span className="easy">Easy</span>
            </td>
            <td>
              <span className="ingredient">Broccoli</span>
              <span className="ingredient">Cheddar Cheese</span>
              <span className="ingredient">Butter</span>
            </td>
            <td>
              <span className="expiring">Expiring</span>
            </td>
            <td>
              <button className="cook-btn">Cook this tonight</button>
            </td>
          </tr>
          <tr>
            <td>
              <span className="recipe-icon"></span>Yogurt & Strawberry
            </td>
            <td>5 mins</td>
            <td>
              <span className="easy">Easy</span>
            </td>
            <td>
              <span className="ingredient">Greek Yogurt</span>
              <span className="ingredient">Strawberries</span>
            </td>
            <td>
              <span className="expiring">Expiring</span>
            </td>
            <td>
              <button className="cook-btn">Cook this tonight</button>
            </td>
          </tr>
          <tr>
            <td>
              <span className="recipe-icon"></span>Veg Omelette
            </td>
            <td>15 mins</td>
            <td>
              <span className="easy">Easy</span>
            </td>
            <td>
              <span className="ingredient">Broccoli</span>
              <span className="ingredient">Cherry Tomatoes</span>
              <span className="ingredient">Cheddar Cheese</span>
            </td>
            <td>
              <span className="expiring">Expiring</span>
            </td>
            <td>
              <button className="cook-btn">Cook this tonight</button>
            </td>
          </tr>
          <tr>
            <td>
              <span className="recipe-icon"></span>Chicken Fry
            </td>
            <td>20 mins</td>
            <td>
              <span className="easy">Easy</span>
            </td>
            <td>
              <span className="ingredient">Chicken Breast</span>
              <span className="ingredient">Carrot Sticks</span>
            </td>
            <td>
              <span className="expiring">Expiring</span>
            </td>
            <td>
              <button className="cook-btn">Cook this tonight</button>
            </td>
          </tr>
          <tr>
            <td>
              <span className="recipe-icon"></span>Bread Toast
            </td>
            <td>5 mins</td>
            <td>
              <span className="easy">Easy</span>
            </td>
            <td>
              <span className="ingredient">Greek Yogurt</span>
              <span className="ingredient">Strawberries</span>
              <span className="ingredient">Greek Yogurt</span>
            </td>
            <td>
              <span className="fresh">Fresh</span>
            </td>
            <td>
              <button className="cook-btn">Cook this tonight</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function CookingPage() {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="mainview">
      <div className="cookingsection">
        <Cooking />
      </div>
      </div>
    </div>
  );
}
export default CookingPage;

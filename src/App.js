import "./App.css";
import Receipt from "./components/Receipt";

const receiptItems = [
  { id: 1, name: "Iced Latte", quantity: 2, price: 3.5 },
  { id: 2, name: "Butter Croissant", quantity: 1, price: 2.75 },
  { id: 3, name: "Chicken Sandwich", quantity: 1, price: 5.25 },
];

function App() {
  return (
    <main className="app">
      <Receipt
        storeName="JSX Coffee"
        address="Phnom Penh, Cambodia"
        orderNumber="R-2026-0717"
        cashier="Student"
        items={receiptItems}
        taxRate={0.1}
      />
    </main>
  );
}

export default App;

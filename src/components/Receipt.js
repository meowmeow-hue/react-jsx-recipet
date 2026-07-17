import ReceiptItem from "./ReceiptItem";

function Receipt({ storeName, address, orderNumber, cashier, items, taxRate }) {
  const subtotal = items.reduce(
    (currentTotal, item) => currentTotal + item.quantity * item.price,
    0,
  );
  const tax = subtotal * taxRate;
  const total = subtotal + tax;
  const currentDate = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date());

  return (
    <section className="receipt-wrapper" aria-label="Purchase receipt">
      <article className="receipt">
        <header className="receipt__header">
          <h1 className="receipt__title">{storeName}</h1>
          <p className="receipt__subtitle">{address}</p>
        </header>

        <div className="receipt__meta">
          <div className="receipt__meta-row">
            <span>Order</span>
            <span>{orderNumber}</span>
          </div>
          <div className="receipt__meta-row">
            <span>Date</span>
            <span>{currentDate}</span>
          </div>
          <div className="receipt__meta-row">
            <span>Cashier</span>
            <span>{cashier}</span>
          </div>
        </div>

        <div className="receipt__items">
          {items.map((item) => (
            <ReceiptItem
              key={item.id}
              name={item.name}
              quantity={item.quantity}
              price={item.price}
            />
          ))}
        </div>

        <div className="receipt__summary">
          <div className="receipt__summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="receipt__summary-row">
            <span>Tax ({taxRate * 100}%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="receipt__summary-row receipt__summary-row--total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        <p className="receipt__footer">Thank you for your purchase!</p>
      </article>

      <button
        className="print-button"
        type="button"
        onClick={() => window.print()}
      >
        Print Receipt
      </button>
    </section>
  );
}

export default Receipt;

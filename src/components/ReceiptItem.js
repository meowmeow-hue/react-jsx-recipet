function ReceiptItem({ name, quantity, price }) {
  const lineTotal = quantity * price;

  return (
    <div className="receipt-item">
      <div>
        <p className="receipt-item__name">{name}</p>
        <span className="receipt-item__details">
          {quantity} × ${price.toFixed(2)}
        </span>
      </div>

      <span className="receipt-item__total">${lineTotal.toFixed(2)}</span>
    </div>
  );
}

export default ReceiptItem;

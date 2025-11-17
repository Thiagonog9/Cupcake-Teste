export default function Cart() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Carrinho 🛒</h1>

      <ul>
        <li>Cupcake de Chocolate – R$ 8,00</li>
      </ul>

      <p>Subtotal: R$ 8,00</p>

      <a href="/checkout">
        <button style={{ marginTop: 20 }}>Finalizar Pedido</button>
      </a>
    </div>
  );
}


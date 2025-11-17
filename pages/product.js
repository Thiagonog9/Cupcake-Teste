export default function Product() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Detalhes do Cupcake 🍫</h1>
      <p>Sabor: Chocolate</p>
      <p>Preço: R$ 8,00</p>

      <a href="/cart">
        <button style={{ marginTop: 20 }}>Adicionar ao carrinho</button>
      </a>
    </div>
  );
}


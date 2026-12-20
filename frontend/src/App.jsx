import React from 'react';
import ProductList from './components/ProductList';

function App() {
  return (
    <main className="container">
      <header className="header">
        <h1>Product Management</h1>
        <p>Browse available products from the inventory API.</p>
      </header>
      <ProductList />
    </main>
  );
}

export default App;

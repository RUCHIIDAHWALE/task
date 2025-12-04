import ProductDashboard from "./components/ProductDashboard";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>
          React Mini <span>Dashboard</span>
        </h1>
        <p className="subtitle">
          Product dashboard using <strong>DummyJSON</strong> API
        </p>
      </header>

      <main>
        <ProductDashboard />
      </main>

      <footer className="app-footer">
        Built by Ruchita Dhawale • Frontend Developer Intern Task
      </footer>
    </div>
  );
}

export default App;

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import RegistrationForm from "./components/RegistrationForm";

function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Header />

      <div style={{ display: "flex" }}>
        <Sidebar />
        <main style={{ marginLeft: "270px", padding: "40px", flex: 1 }}>
          <RegistrationForm />
        </main>
      </div>
    </div>
  );
}

export default App;

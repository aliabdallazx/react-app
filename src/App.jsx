import Navbar from "./components/Navbar";
import Card from "./components/Card";
import User from "./components/User";
import "./App.css";

function App() {
  return (
    <>
      <Navbar
        logoText="MyApp"
        menu1="Home"
        menu2="About"
        menu3="Contact"
      />

      <h2>Cards</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <Card
          title="React Basics"
          description="Learn React fundamentals"
          buttonText="Start"
        />
        <Card
          title="Props & Components"
          description="Understand reusable components"
          buttonText="Learn More"
        />
      </div>

      <h2>Users</h2>
      <User
        name="ALZAIM ALI"
        email="aliabdalla09zx@gmail.com"
        role="Admin"
      />
      <User
        name="ALI 4G"
        email="alzaimali09@gmail.com"
        role="User"
      />
    </>
  );
}

export default App;

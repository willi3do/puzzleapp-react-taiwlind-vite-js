import Header from "./components/Header.jsx";
import GameGrid from "./components/GameGrid.jsx";
import OdinTest from "./components/ThemeToggle.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Header className="bg-500">
        <OdinTest />
      </Header>
      <Footer className="flex justify-end">TOP</Footer>
      <GameGrid />
    </>
  );
}

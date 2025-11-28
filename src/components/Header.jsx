import ThemeToggle from "./ThemeToggle";
import TOP from "./TOP.jsx";

export default function Header() {
  return (
    <nav
      id="header"
      className="flex flex-row justify-around items-center w-screen h-10  bg-200 overflow-hidden"
    >
      <div id="reactLog">
        <img
          src="/src/assets/react.svg"
          alt="react log"
          className=" h-7 w-8 "
        />
      </div>

      <span className=" flex flex-row h-fit w-fit font-bold text-xl ">
        <h1 className="text-white">Welcome To</h1>
        <h1 className="text-black">React Puzzle App</h1>
      </span>
      <TOP />

      <ThemeToggle />
    </nav>
  );
}

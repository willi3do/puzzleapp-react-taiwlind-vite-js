import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <nav
      id="header"
      className="flex flex-row justify-around text-center
   place-center mt-1"
    >
      <div id="reactLog">
        <img
          src="/src/assets/react.svg"
          alt="react log"
          className=" h-7 w-8 "
        />
      </div>
      <span className=" flex flex-row items-center h-5  font-bold text-3xl">
        <span className="text-white">Welcome To</span>
        <span className="text-black">React Puzzle App</span>
      </span>
      <ThemeToggle />
    </nav>
  );
}

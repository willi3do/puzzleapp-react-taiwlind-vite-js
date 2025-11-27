import { useState, useEffect } from "react";

import { SunMoon } from "lucide-react";
import { Sun } from "lucide-react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.body.className = isDark
      ? "Dark text-white bg-500"
      : " text-black bg-100";
  }, [isDark]);

  return (
    <div>
      <button onClick={() => setIsDark(!isDark)}>
        {isDark ? <SunMoon size={30} /> : <Sun size={30} />}
      </button>
    </div>
  );
}

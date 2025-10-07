"use client";

import { useState, useEffect } from "react";

function ThemeSwitcher() {
  const [dark, setDark] = useState(false);

  // 🔹 Jalankan sekali saat komponen pertama kali dimuat
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDark(true);
      document.body.classList.add("dark-mode");
    }
  }, []);

  // 🔹 Jalankan setiap kali state `dark` berubah
  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <button
      id="theme-switcher"
      className="theme-switcher"
      onClick={() => setDark((prev) => !prev)}
    >
      {dark ? "🌙 Mode Gelap" : "☀️ Mode Terang"}
    </button>
  );
}

export default ThemeSwitcher;

import { useEffect, useState } from "react";

import Home from "./pages/Home";

import Cursor from "./components/effects/cursor";
import ScrollProgress from "./components/effects/scrollprogress";
import Particles from "./components/effects/particles";
import Lightning from "./components/effects/lightning";

import LoadingScreen from "./components/loader/loadingscreen";
import ThemeSwitcher from "./themeswitcher/themeswitcher";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <>
      <ScrollProgress />
      <Cursor />
      <Particles />
      <Lightning />

      <div
        className="
        fixed
        inset-0
        -z-10
        bg-[radial-gradient(circle_at_center,#7f1d1d_0%,#050505_70%)]
        "
      />

       <ThemeSwitcher />
  <Home />
    </>
  );
}

export default App;
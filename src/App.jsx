import { useState, useEffect } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

import { BootLoader, Dock, Home, Navbar, Welcome, ArrowPointer } from "#components";
import {
  Terminal,
  Safari,
  Resume,
  Finder,
  Text,
  Image,
  Contact,
  Gallary,
  
} from "#windows";

gsap.registerPlugin(Draggable);

const App = () => {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [booting]);

  return booting ? (
    <BootLoader onComplete={() => setBooting(false)} />
  ) : (
    <main>
      <ArrowPointer />
      <Navbar />
      <Welcome />
      <Dock />

      <Terminal />
      <Safari />
      <Resume />
      <Finder />
      <Text />
      <Image />
      <Contact />
      <Home />
      <Gallary/>
      
    </main>
    
  );
};

export default App;

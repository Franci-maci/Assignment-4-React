import React, { useState } from "react";
import NavBar from "./components/NavBar";
import Body from "./components/Body";
import Footer from "./components/Footer";

// Data objects for dynamic content
const navLinksData = [
  { id: 1, name: "Home", href: "#home" },
  { id: 2, name: "About Me", href: "#about" },
  { id: 3, name: "Projects", href: "#projects" },
  { id: 4, name: "Contact", href: "#contact" },
];

const bodyContentData = [
  {
    id: 1,
    title: "Welcome to My First React App!",
    content:
      "This is my homework project where I'm learning about props and components. Pretty cool how everything connects!",
    featured: true,
  },
  {
    id: 2,
    title: "Learning React is Fun",
    content:
      "I'm getting the hang of passing data between components. Who knew props could be this useful?",
    featured: false,
  },
  {
    id: 3,
    title: "Next Up: Routing",
    content:
      "Can't wait to learn about React Router so these nav links actually work properly!",
    featured: true,
  },
];

function App() {
  const [currentContent, setCurrentContent] = useState(bodyContentData);
  const [siteTitle] = useState("My React Learning Journey");

  return (
    <div className="App">
      <NavBar links={navLinksData} title={siteTitle} brandColor="#28a745" />
      <Body
        content={currentContent}
        onContentUpdate={setCurrentContent}
        welcomeMessage="Hey there! Check out what I built with React props 🚀"
      />
      <Footer
        companyName="Built by Francisco Macias"
        year={new Date().getFullYear()}
        socialLinks={["GitHub", "LinkedIn", "Instagram"]}
      />
    </div>
  );
}

export default App;

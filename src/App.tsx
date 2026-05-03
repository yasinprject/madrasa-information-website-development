import { useState } from "react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Academics from "./pages/Academics";
import Admission from "./pages/Admission";
import Faculty from "./pages/Faculty";
import Notice from "./pages/Notice";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

export default function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    switch (page) {
      case "about": return <About />;
      case "academics": return <Academics />;
      case "admission": return <Admission />;
      case "faculty": return <Faculty />;
      case "notice": return <Notice />;
      case "gallery": return <Gallery />;
      case "contact": return <Contact />;
      default: return <Home setPage={setPage} />;
    }
  };

  return (
    <Layout currentPage={page} setPage={setPage}>
      {renderPage()}
    </Layout>
  );
}

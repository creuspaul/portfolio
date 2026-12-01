
import PortfolioGrid from "./PortfolioGrid";
import Atelier from "./atelier/atelier";
import PrintPage from "./print/PrintPage";
import ObjetPage from "./objet/ObjetPage";
import EspacePage from "./espace/espacePage";

export default function App() {
  const path = window.location.pathname;

  if (path.startsWith("/atelier")) {
    return <Atelier />;
  }

  if (path.startsWith("/print")) {
    return <PrintPage />;
  }

  if (path.startsWith("/objet")) {
    return <ObjetPage />;
  }

  if (path.startsWith("/espace")) {
    return <EspacePage />;
  }

  return <PortfolioGrid />;
}

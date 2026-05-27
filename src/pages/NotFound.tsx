import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <Helmet>
        <title>Página não encontrada (404) | MD Consultoria</title>
        <meta name="description" content="A página que você procura não existe. Volte para a home da MD Consultoria e simule seu consignado INSS." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href={`https://consignado-inss.lovable.app${location.pathname}`} />
        <meta property="og:title" content="Página não encontrada (404) | MD Consultoria" />
        <meta property="og:description" content="A página que você procura não existe." />
        <meta property="og:url" content={`https://consignado-inss.lovable.app${location.pathname}`} />
      </Helmet>
      <div className="flex min-h-screen items-center justify-center bg-muted">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold">404</h1>
          <p className="mb-4 text-xl text-foreground">Oops! Página não encontrada</p>
          <a href="/" className="text-primary underline hover:text-primary/90">
            Voltar para a home
          </a>
        </div>
      </div>
    </>
  );
};

export default NotFound;

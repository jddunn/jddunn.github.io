import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { DefaultSeo } from "next-seo";
import SEO from "../next-seo.config";
import Layout from "../components/Layout";
import "../styles/globals.scss";

function MyApp({ Component, pageProps }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    try {
      // Initialize theme on mount
      const savedTheme = localStorage.getItem('theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const theme = savedTheme || (prefersDark ? 'dark' : 'light');
      
      document.documentElement.classList.toggle('dark', theme === 'dark');
      document.documentElement.setAttribute('data-theme', theme);
    } catch (error) {
      console.error('Theme initialization error:', error);
      // Set default dark theme as fallback
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  useEffect(() => {
    const handleStart = () => setLoading(true);
    const handleComplete = () => setLoading(false);

    router.events.on('routeChangeStart', handleStart);
    router.events.on('routeChangeComplete', handleComplete);
    router.events.on('routeChangeError', handleComplete);

    return () => {
      router.events.off('routeChangeStart', handleStart);
      router.events.off('routeChangeComplete', handleComplete);
      router.events.off('routeChangeError', handleComplete);
    };
  }, [router]);

  return (
    <>
      {/* Site-wide SEO defaults. next/head tags render only inside the app tree, so
          the DefaultSeo in _document emits nothing; page NextSeo tags override these. */}
      <DefaultSeo {...SEO} />
      {loading && (
        <div className="loading-overlay">
          <div className="victorian-spinner">
            <div className="spinner-ornament">
              <div className="spinner-gear"></div>
              <div className="spinner-inner"></div>
              <div className="spinner-flourish"></div>
            </div>
            <p className="loading-text">Loading...</p>
          </div>
        </div>
      )}
      <div className="paper-shapes" />
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  );
}

export default MyApp;

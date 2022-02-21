import '../styles/globals.css'
import 'bootstrap/dist/css/bootstrap.css'
import "@fortawesome/fontawesome-free/js/all.js"; // import Font Awesome CSS
import { config } from "@fortawesome/fontawesome-svg-core";
import * as ga from '../lib/ga'
import { useEffect } from 'react'
import { useRouter } from 'next/router'
config.autoAddCss = false;
import { saveTheDomain } from '../common/functions'

function MyApp({ Component, pageProps }) {

  const router = useRouter()

  useEffect(() => {
    const handleRouteChange = (url) => {
      ga.pageview(url)
    }
    //When the component is mounted, subscribe to router changes
    //and log those page views
    router.events.on('routeChangeComplete', handleRouteChange)

    // If the component is unmounted, unsubscribe
    // from the event with the `off` method
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange)
    }
  }, [router.events])

  return <Component {...pageProps} />
}

export default MyApp

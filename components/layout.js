import Head from 'next/head'
import Header from './header'
import Footer from './footer'


export default function Layout ({ children, ...props}){

    return (
      <>
        <Head>
          <meta
            name="description"
            content={props.MetaDescription}
          />
          <meta
            name="title"
            content={props.MetaTitle}
          />
        </Head>
        <div className="main-container">
          <Header thesuggestions={props.thesuggestions} />
          <main>{children}</main>
          <Footer />
        </div>
      </>
    )

}

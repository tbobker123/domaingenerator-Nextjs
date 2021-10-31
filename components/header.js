import Link from 'next/link'
import SearchBox from './searchBox';
import Router from 'next/router'

export default function Header(props){

  const handleClick = (e) => {
    e.preventDefault();
    props.setsuggestions(null);
    Router.push('/');
  }

  return (
    <>
    <div className="bg-white align-self-stretch  p-2">
      <div className="container">
        <h1>
          <Link href="/">
            <a style={{"textDecoration": "none"}} className="text-dark font-weight-bold" onClick={handleClick}>DomainGenerator</a>
          </Link>
        </h1>
      </div>
    </div>
    <div className="mb-5 mt-5 text-center bg-dark">
        <h1 margin="0em">Looking for a catchy domain name?</h1>
        <p> Search our domain name generator for a memorable name</p>
        <SearchBox handleSubmit={props.handleSubmit} />
    </div>
    </>
  )
}

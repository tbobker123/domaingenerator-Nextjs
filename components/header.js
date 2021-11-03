import Link from 'next/link'
import SearchBox from './searchBox';
import Router from 'next/router'
import Image from 'next/image'
import styled from 'styled-components';



const Wrapper = styled.div`
  width: 100%;
  h1{
    font-weight:600;
  }
  image{
    border: 1px solid black;
  }
`;

export default function Header(props){

  const handleClick = (e) => {
    e.preventDefault();
    props.thesuggestions(null);
    Router.push('/');
  }


  return (
    <Wrapper>
    <div className=" p-4 mb-5 mt-5 text-center">

      <Link href="/">
        <a style={{"textDecoration": "none"}} className="text-dark" onClick={handleClick}>
        <h1 className="">Domain Generator</h1>
        </a>
      </Link>
      <p className="text-dark">It all starts with a domain name</p>
      <div className="mb-3"></div>
      <SearchBox handleSubmit={props.handleSubmit} />
    </div>
    </Wrapper>
  )
}

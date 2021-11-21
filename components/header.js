import Link from 'next/link'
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
  background: #e9ecef;
`;

export default function Header({children, ...props}){

  const handleClick = (e) => {
    e.preventDefault();
    props.thesuggestions && props.thesuggestions(null)
    Router.push('/');
  }


  return (
    <div>
    <div className=" p-4 pb-0 mb-0 text-center">

      <Link href="/">
        <a style={{"textDecoration": "none"}} className="text-dark" onClick={handleClick}>
        <Image src={process.env.NEXT_PUBLIC_LOGO} height={200} width={200} alt="DomainGenerator - it all starts with a domain name" />
        </a>
      </Link>
      <div className="mb-3"></div>
      {children}
    </div>
    </div>
  )
}

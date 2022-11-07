import Link from 'next/link'
import Router from 'next/router'
import Image from 'next/image'
import styled from 'styled-components';
import NavDropdown from 'react-bootstrap/NavDropdown'
import Navbar from 'react-bootstrap/Navbar'
import Nav from 'react-bootstrap/Nav'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import SavedDomains from './savedDomains'
import { useState } from 'react';

const TopLinks = styled.div`
  a{
    font-size: 18px;
    color: #515151;
    font-weight: normal;
    text-decoration:none;
    line-height: 60px;
  }
`;


/*
const myLoader = ({ src, width, quality }) => {
  return `https://i1.wp.com/flippinmadness.com/wp-content/uploads/2021/09/${src}?fit=372%2C57&ssl=1`
}
*/
export default function Header({children, thesuggestions}){

  const [openMenu, setOpenMenu] = useState('none');

  const handleClick = (e) => {
    e.preventDefault();
    props.thesuggestions && props.thesuggestions(null)
    Router.push('/');
  }

  const handleOpenCloseMenu = (e) => {
    if(openMenu == 'none'){
      setOpenMenu('block');
    } else {
      setOpenMenu('none');
    }
    console.log(openMenu);
  }

  const NavItem = styled.nav`
    &hover li.dropdown-menu {
      display: block;
    }
    font-family: inherit;
  `;

  const CustomMenu = styled.div`
    display: ${openMenu};
    position: absolute;
    z-index: 1000;
    min-width: 15rem;
    padding: 0.5rem 0.5rem;
    margin: 0;
    font-size: 1rem;
    color: #212529;
    text-align: left;
    list-style: none;
    background-color: #fff;
    background-clip: padding-box;
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 0.25rem;

    ul{
      list-style:none;
      padding:0;
      margin:0;
    }
  `;




  return (

<>
  <div className="header-top-area clearfix bg-light">
    <div className="container">


    <Navbar collapseOnSelect expand="lg" bg="light" variant="light">
      <Container>
      <Navbar.Brand href={handleClick}>
      <h1>
        <Link href="/">
          <a style={{"color":"black", "textDecoration": "none"}}>domaingenerator.app</a>
        </Link>
        </h1>
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="responsive-navbar-nav" />
      <Navbar.Collapse id="responsive-navbar-nav">
        <Nav className="me-auto">
        </Nav>
        <Nav>
          <Nav.Link eventKey={2} href="https://flippinmadness.com">Blog</Nav.Link>
          <NavDropdown title="Tools" id="collasible-nav-dropdown">
            <NavDropdown.Item href="./business-name-generator">Business Name Generator</NavDropdown.Item>
            <NavDropdown.Item href="./secure-password-generator">Secure Password Generator</NavDropdown.Item>
            <NavDropdown.Item href="./timestamp-generator">Timestamp Generator</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item href="#action/3.4">Recommended Hosting</NavDropdown.Item>
          </NavDropdown>
        </Nav>
        <div style={{"position":"relative"}}>&nbsp;&nbsp;&nbsp;&nbsp;</div>
        <SavedDomains />
      </Navbar.Collapse>
      </Container>
    </Navbar>

    </div>
  </div>

</>
  )
}

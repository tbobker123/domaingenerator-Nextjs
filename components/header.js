import Link from 'next/link'
import Router from 'next/router'
import styled from 'styled-components';
import Navbar from 'react-bootstrap/Navbar'
import Nav from 'react-bootstrap/Nav'
import Container from 'react-bootstrap/Container'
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
              <a className="text-dark text-decoration-none fw-bold">DomainGenerator</a>
            </Link>
            </h1>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="me-auto">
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

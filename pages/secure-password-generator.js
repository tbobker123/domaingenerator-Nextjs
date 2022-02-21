import Link from 'next/link'
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Header from '../components/header';
import Footer from '../components/footer'

const H1 = styled.h1`
  font-size: 72px;
  font-weight:900;
`;

const MainWrapper = styled.div`
  display: flex;
  flex-direction:column;
  justify-content: space-between;
  height:100vh;
  overflow:auto;
  backgrouns:#f2f2f2;
  color: white;
  flex-div{
    flex:1;
  }
  font-weight: 400;
  text-transform: none;
  font-size: 20px;
  font-family: "Open Sans",sans-serif;
  ${H1}{
    text-align:left;
  }
  @media (min-width: 768px) {
    ${H1}{
      text-align:center;
    }
  }
`;


function About() {


  return (

    <MainWrapper>

      <Header>
        <h1 className="text-dark">About Us</h1>
      </Header>

       <div className="bg-white container w-100 flex-div" style={{"maxWidth":"1200px"}}>


           <div className="container text-dark">
              <H1><strong>Secure Password Generator</strong></H1>

           </div>
       </div>

       <Footer />

   </MainWrapper>

  )
}

export default About

import Link from 'next/link'
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Header from '../components/header';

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
              <H1><strong>It all starts with a domain name</strong></H1>
               <p>
                 Domain Generator app was first launched earlier 2020 and has since been rebuilt with a faster engine that generates better results.
               </p>
               <p>
                 Internet business is built on the foundation of great domain name that are memorable, branded and fun. When you start a new venture, you need a great domain name.
                 It is the difference between success and failure. But finding a new business domain name should be fun, not stressful.
               </p>
               <p>
                 That&apos;s what Domain Generator App is all about. Bringing the joy back to finding a great domain name. It should be exciting, not full of
                 disapointment.
               </p>
           </div>
       </div>

       <div className="text-center p-3 text-dark flex-div" style={{"maxHeight":"50px"}}>
         <p className="font-weight-bold"><strong>Copyright © 2021 DomainGenerator.app</strong></p>
       </div>

   </MainWrapper>

  )
}

export default About

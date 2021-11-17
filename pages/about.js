import Link from 'next/link'
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';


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
`;

function About() {


  return (

    <MainWrapper>

      <div className="p-5 w-100 text-dark text-center flex-div" style={{"background":"#f2f2f2"}}>
        <h1>Domain Generator - About Us</h1>
      </div>

       <div className="bg-white container w-75 flex-div" style={{"maxWidth":"1000px"}}>

           <div className="text-center">
               <a href="https://www.a2hosting.com?aid=60f454f2127f1&amp;bid=a3194333" target="_top">
               <img src="//affiliates.a2hosting.com/accounts/default1/9u7wabf7le4/a3194333.jpg" alt="" title="" width="728" height="90" /></a><img src="https://affiliates.a2hosting.com/scripts/9u7waif7le4?aid=60f454f2127f1&amp;bid=a3194333" width="1" height="1" alt="" />
           </div>

           <div className="container text-dark">
              <h1 className="text-center"><strong>Domain Generator has been built to find the perfect domain name</strong></h1>
               <p>
                 Domain Generator app was first launched earlier this year and has since been rebuilt to be faster and to generate better results
               </p>
               <p>
                 Internet business is built on the foundation of great domain names that are memorable, branded and fun. When you start a new venture, you need a great domain names
                 it is the difference between success and failure. But it should be fun to search for a new business name.
               </p>
               <p>
                 That's what Domain Generator App is all about. Bringing the joy back to finding a great domain name for your business or startup. It should be exciting, not full of
                 disapointment because the .com is unavailable!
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

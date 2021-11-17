import React from 'react';
import styled from 'styled-components';
import Header from '../components/header';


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
`;


function Blog() {


  return (

    <MainWrapper>

      <Header>
        <h1 className="text-dark">Blog</h1>
      </Header>

       <div className="bg-white container w-100 flex-div" style={{"maxWidth":"1200px"}}>


           <div className="container text-dark text-center">
               <p>
                This blog is currently empty.
               </p>
           </div>
       </div>

       <div className="text-center p-3 text-dark flex-div" style={{"maxHeight":"50px"}}>
         <p className="font-weight-bold"><strong>Copyright © 2021 DomainGenerator.app</strong></p>
       </div>

   </MainWrapper>

  )
}

export default Blog

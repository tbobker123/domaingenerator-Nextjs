import Head from 'next/head'
import * as React from 'react';
import styled from 'styled-components';
import Image from 'next/image'

const Container =  ({ className, children }) => (
  <div className={`align-self-stretch text-dark bg-white mb-4 ${className}`}>
    <div className="container">
      {children}
    </div>
  </div>
);

const StyledContainer = styled(Container)`
  margin: 10px auto;
  width: 90%;
  p{
    font-size: 18px;
    line-height: 36px;
  }
  h3{
      padding: 16px 0 0;
  }
  h2{
    font-size:2rem;
    font-weight:500;
  }
  @media (min-width: 768px) {
    padding: 10px;
    width: 60%;
    h3{
      font-size:20px;
      padding: 24px 200px 0;
      line-height: 30px;
      margin-bottom:20px;
    }
  }
`;


export default function Frontpage() {

    return (

    <StyledContainer>
      <div className="row">

        <div className="col p-3">
          <div className="mt-0 m-3"></div>
          <h2>Why Use Our Generator?</h2>
          <p>Our tool generats a domain name for you without the need to seed with a keyword. You can easily click on any of the generated suggested domain names to further search and find other suggested domain names. This tool can be described as a business name generator, company name generator or domain name generator. To provide more control to the results, you can choose what type of words to include: verbs, nouns, prepositions and adjectives.</p>

        </div>
      </div>

      <div className="row">

        <div className="col p-3">
          <div className="mt-0 m-3"></div>
          <h2>Business Name Generator</h2>
          <p>
          If you cannot think of any ideas, use our domain name generator. Simply select the type of words you want to include in your domain name and click the generate button. A domain name will appear and being searching the most popular domain name extensions for availability. You will also find more domain name suggestions below.
          </p>
        </div>
      </div>


      <div className="row">
        <div className="col p-3">
          <div className="mt-0 m-3"></div>
          <h2>Domain Name Search</h2>
          <p>
          Domain name generator search results appear below. Our domain name checker automatically lists the most popular domain extensions and tells you if they are availabe. Domains that are already taken, but for sale will appear in the list as available. Great domains are short, memorable, and easy to spell. Other more alternative domain extensions are also very popular. This tool is a all-in-one name generator.

          </p>
          </div>
      </div>

      <div className="row">
        <div className="col p-3">
          <div className="mt-0 m-3"></div>
          <h2>Domain name availability</h2>
          <p>Domain generator verifies the availability of the generated domain name by running a DNS query. WHOIS lookups are much slower than DNS queries, but provide more information about who registered the name.</p>
          </div>
      </div>
    </StyledContainer>
  )

}

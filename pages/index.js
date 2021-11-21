import React, { useState, useEffect } from 'react';
import Frontpage from '../components/frontpage';
import Header from '../components/header';
import PopularExtensions from '../components/popularExtensions';
import ShowTheSuggestions from '../components/showSuggestions';
import { GetDomainStatus } from '../common/functions';
import axios from 'axios';
import Link from 'next/link'
import styled from 'styled-components';
import * as ga from '../lib/ga'
import SearchBox from '../components/searchBox';
import Footer from '../components/footer'

const MainWrapper = styled.div`
  display: flex;
  flex-direction:column;
  justify-content: space-between;
  height:100vh;
  overflow:auto;
  backgrouns:#f2f2f2;
  color: white;
`;



function HomePage() {


  const [searchDomain, setSearchdomain] = useState(null);
  const [suggestions, setSuggestions] = useState(null);
  const [background, setBackground] = useState('#f6ffed');
  const [icon, setIcon] = useState('fa-exclamation-circle');


  useEffect(()=>{
    if(suggestions !== null){
      const links = document.getElementsByClassName('generated-domain-name');
      for (let i=0;i<links.length;i++){
        GetDomainStatus(links[i].dataset.domain).then((data)=>{
          console.log(data);
          let color = 'white';
          let status = data.toString();
          if(status === '3') color = '#f6ffed'; icon='.fa-exclamation-circle';
          if(status === '0') color = '#ffeded'; icon='.fa-exclamation-circle';
          if(status === '2') color = '#fff9ed'; icon='.fa-check-circle';
          links[i].parentNode.style.background = color;
          console.log(links[i].querySelector(icon));
          //links[i].querySelector(icon).style.display='inline';
          links[i].style.fontWeight = 'bold';
        })
      }
    }
  })


    const handleSubmit = (event) => {
      event.preventDefault();
      let keyword = event.target.name.value;
      ga.event({
        action: "search",
        params : {
          search_term: keyword
        }
      })
      setSearchdomain(keyword);
      const tlds = '.com,.net,.io,.org,.co,.xyz,.app,.us';
      let queryPath = `https://sugapi.verisign-grs.com/ns-api/2.0/suggest?include-registered=false&tlds=${tlds}&include-suggestion-type=true&sensitive-content-filter=true&use-numbers=true&max-length=20&lang=eng&max-results=100&name=${keyword}&use-idns=false`

          axios.get(queryPath).then(function(response){
            let domainnames = [];

            response.data.results.forEach(item => domainnames.push(item.name))
            //console.log(domainnames);
            setSuggestions(domainnames);
          }).catch(function(error){
              console.log(error);
              setSuggestions(["error"]);
          });
      }


  return (

  <>
   <MainWrapper>

      <Header thesuggestions={setSuggestions}>
        <SearchBox handleSubmit={handleSubmit} />
      </Header>

      <div className="bg-white align-self-stretch">

        {suggestions == null
          ?
          <Frontpage />
          :
          <>
          <PopularExtensions domain={searchDomain} background={background} icon={icon} />
          <ShowTheSuggestions suggestions={suggestions} background={background} icon={icon}  />
          </>
          }
      </div>

      <Footer />

  </MainWrapper>
  </>

  );
}




export default HomePage;

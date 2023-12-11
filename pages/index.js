import React, { useState, useEffect } from 'react';
import Frontpage from '../components/frontpage';
import PopularExtensions from '../components/popularExtensions';
import ShowTheSuggestions from '../components/showSuggestions';
import { GetDomainStatus } from '../common/functions';
import Link from 'next/link'
import styled from 'styled-components';
import SearchBox from '../components/searchBox';
import Layout from '../components/layout'

const H1 = styled.h1`
  text-align:left;
  font-size: 36px;
  font-weight:900;
  @media (min-width: 768px) {
    font-size: 72px;
    text-align:center;
  }
`;




function HomePage() {


  const [searchDomain, setSearchdomain] = useState(null);
  const [suggestions, setSuggestions] = useState(null);
  const [filterSuggestions, setFilteredSuggestions] = useState(null);
  const [background, setBackground] = useState('#f6ffed');
  const [icon, setIcon] = useState('fa-exclamation-circle');

  const tld = ['.com','.net','.io','.org','.co','.xyz','.app','.us'];



  useEffect(()=>{
    if(suggestions !== null){
      setFilteredSuggestions(suggestions);
      const links = document.getElementsByClassName('generated-domain-name');
      for (let i=0;i<links.length;i++){
        GetDomainStatus(links[i].dataset.domain).then((data)=>{
          let color = 'white';
          let status = data.toString();
          if(status === '3') color = '#f6ffed';
          if(status === '0') color = '#ffeded';
          if(status === '2') color = '#fff9ed';
          if(typeof links[i] !== 'undefined'){
            links[i].parentNode.style.background = color;
            links[i].style.fontWeight = 'bold';
          }
        })
      }
    }
  }, [suggestions])

  const filterResults = (e) => {
    let value = e.target.innerHTML.toLowerCase();
    let result = [];
    result = suggestions.filter((data) => {
      return data.search(value) != -1;
    });
    setFilteredSuggestions(result);
  }

  const saveTheDomain = (domain) => {
    let v, d = localStorage.getItem('domains');
    console.log(d);
    if(d !== null){
      v = JSON.parse(d);
    } else {
      v = [];
    }

    v.push(domain);
    localStorage.setItem('domains',JSON.stringify(v));
    console.log("domain saved");
  }



  return (
   <Layout thesuggestions={setSuggestions}>
      <div className="bg-white align-self-stretch">
      <SearchBox suggestion={setSuggestions} searchDomain={setSearchdomain} />
        {suggestions == null
          ? <Frontpage />
          :
          <>
          <PopularExtensions domain={searchDomain} background={background} icon={icon} saveTheDomain={saveTheDomain} />
          <ShowTheSuggestions suggestions={filterSuggestions} background={background} icon={icon}  saveTheDomain={saveTheDomain} />
          </>
          }
      </div>
  </Layout>
  );
}




export default HomePage;

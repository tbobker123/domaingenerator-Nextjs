import React, { useState, useEffect } from 'react';
import Frontpage from '../components/frontpage';
import Header from '../components/header';
import PopularExtensions from '../components/popularExtensions';
import ShowTheSuggestions from '../components/showSuggestions';
import { GetDomainStatus } from '../common/functions';
import axios from 'axios';
import Link from 'next/link'



function HomePage() {


  const [searchDomain, setSearchdomain] = useState(null);
  const [suggestions, setSuggestions] = useState(null);
  const [background, setBackground] = useState('#f6ffed');
  const [icon, setIcon] = useState('facheckcircle');

  useEffect(()=>{
    if(suggestions !== null){
      const links = document.getElementsByClassName('generated-domain-name');
      for (let i=0;i<links.length;i++){
        GetDomainStatus(links[i].dataset.domain).then((data)=>{
          console.log(data);
          let color = 'white';
          let icon = '.facheckcircle';
          let status = data.toString();
          if(status === '3') color = '#f6ffed'; icon='.facheckcircle';
          if(status === '0') color = '#ffeded'; icon='.facheckcircle';
          if(status === '2') color = '#fff9ed'; icon='.faexclationcircle';
          links[i].parentNode.style.background = color;
          //links[i].querySelector(icon).style.display='inline';
          links[i].style.fontWeight = 'bold';
        })
      }
    }

  })


    const handleSubmit = (event) => {
      event.preventDefault();
      let keyword = event.target.name.value;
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
   <div className="d-flex flex-column align-self-end text-white align-items-center" style={{"height":"100vh","overflow":"auto", "background":"#f2f2f2"}}>

      <Header handleSubmit={handleSubmit} thesuggestions={setSuggestions} />

      <div className="bg-white align-self-stretch">
        {suggestions == null
          ?
          <Frontpage />
          :
          <>
          <PopularExtensions domain={searchDomain} />
          <ShowTheSuggestions suggestions={suggestions} />
          </>
        }
      </div>

  </div>


  <div className="bg-dark text-center p-3 h-25 text-white">
    <p>Copyright © 2021 DomainGenerator.app</p>
  </div>

  </>

  );
}




export default HomePage;

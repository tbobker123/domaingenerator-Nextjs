import { useState, useRef } from 'react';
import axios from 'axios';
import * as ga from '../lib/ga'
import styled from 'styled-components';
import { GetDomainSuggestions } from '../common/search';

function SearchBox ({ suggestion, searchDomain, ...props }){


  const submitButton = useRef(null);
  const searchInput = useRef(null);


  const handleSubmit = (event) => {
      event.preventDefault();
      let keyword = event.target.name.value;
      /*ga.event({
        action: "search",
        params : {
          search_term: keyword
        }
      })*/
      searchDomain(keyword);

      GetDomainSuggestions(keyword).then( response => {
        let domainnames = [];
        const resp = response.results;

        resp.forEach((item) => {
          domainnames.push(item.name);
        })
        suggestion(domainnames);
        console.log(domainnames);
      }).catch( error => {
        console.log(error);
        suggestion(["error"]);
      });


      /*axios.get(`./api/search?q=${keyword}`).then(function(response){
        let domainnames = [];
        const resp = response.data.results;

        resp.forEach((item) => {
          domainnames.push(item.name);
        })
        suggestion(domainnames);
        console.log(domainnames);
      }).catch(function(error){
          console.log(error);
          suggestion(["error"]);
      });
      */
    }

    const QuickSearch = styled.div`
      font-family: arial;
      .domain-search{
        cursor:pointer;
        margin: 3px;
      }
    `;

    const SearchButtonWrapper = styled.div`
      .domain-search{
        font-size: 30px;
      }
      .domain-search:before{
        content:none !important;
      }
      .search-input{
        font-family:inherit !important;
      }
    `;

    const QuickSearchBtn = (evt) =>{
      let term = evt.target.innerText;
      searchInput.current.value=term;
      console.log(searchInput.current.value);
      submitButton.current.click();
    }



  return (

        <div className="bg-dark text-center p-5">
          <div className="header-search-area" style={{"position":"relative","top":"25px","padding":"0px 0px"}}>
            <div className="container">
              <div className="logo">
                <div className="clearfix"></div>
                <div className="logo w-100">
                  <h1 className="onSearchShowHide text-white"><strong>Looking for a catchy domain name?</strong></h1>
                  <h5 className="text-white">Search our domain name generator for a memorable name</h5>
                <div>
              </div>
            </div>
          </div>


          <SearchButtonWrapper className="row">
            <div id="domain-search" className="search index-search col-md-8 offset-md-2 mb-0">
                <form onSubmit={handleSubmit} className="w-100">
                <div className="input-group">
                  <input ref={searchInput} className="form-control input-lg Search search-input" id="search-input" autoFocus="autofocus" autoComplete="off" name="name" maxLength="253" placeholder="Search for a domain name. . ." type="text" />
                  <span id="btn_background" className="input-group-btn search-btn">
                    <button ref={submitButton} id="search-button" className="domain-btn btn btn-success btn-lg Search domain-search" type="submit" value="Search" style={{"color":"#14a800"}}><i className="fas fa-search text-white"></i></button>
                  </span>
                </div>
                </form>
            </div>
          </SearchButtonWrapper>

          <QuickSearch className="row">
            <div className="col-md-8 offset-md-2 mb-5 text-start">
              <div className="d-block text-white fs-4">
                <span className="font-weight-bold text-white">Try:</span>
                <span onClick={QuickSearchBtn} className="domain-search text-warning">news</span>,
                <span onClick={QuickSearchBtn} className="domain-search text-warning">social</span>,
                <span onClick={QuickSearchBtn} className="domain-search text-warning">shopping</span>,
                <span onClick={QuickSearchBtn} className="domain-search text-warning">travel</span>,
                <span onClick={QuickSearchBtn} className="domain-search text-warning">tech</span>
              </div>
            </div>
          </QuickSearch>

        </div>
      </div>

      </div>

  )
}

export default SearchBox;

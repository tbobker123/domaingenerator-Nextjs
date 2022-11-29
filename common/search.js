import axios from 'axios';

const GetDomainStatus = async ( domain ) => {
  return new Promise((resolve, reject) => {
      let queryPath = `https://dns.google/resolve?type=SOA&name=${domain}`
      fetch( queryPath )
          .then(( response ) => response.json( ))
          .then(( data ) => {
              resolve(data.Status);
          })
          .catch(( err ) => {
              reject(err);
              console.log( err );
          })
  })
};


export function GetDomainSuggestions(query) {
    return new Promise( (resolve, reject) => {
        const keyword = query ;

        const tlds = '.com,.net,.io,.org,.co,.xyz,.app,.us,.blog,.shop,.land,.video,.review,.host,.dev';
    
        let queryPath = `https://sugapi.verisign-grs.com/ns-api/2.0/suggest?include-registered=false&tlds=${tlds}&include-suggestion-type=true&sensitive-content-filter=true&use-numbers=true&max-length=20&lang=eng&max-results=100&name=${keyword}&use-idns=false`
    
        axios.get(queryPath).then(function(response){
          let domainnames = [];
          response.data.results.forEach(item => domainnames.push(item.name.trim()))
          resolve({ results: response.data.results });
          //response.data.results.forEach(item => console.log(item.name))
        }).catch(function(error){
            console.log(error);
            reject({ data: JSON.stringify(domainnames) });
        });
    });
}

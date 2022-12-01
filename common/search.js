import axios from 'axios';

const GetDomainStatus = async ( domain ) => {
  
  /*  return new Promise((resolve, reject) => {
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
  */

    return new Promise( (resolve, reject) => {
        fetch(`https://domaingenerator.app/wp-json/business-name-generator/v1/checkavailability/${domain}`)
        .then( response => response.json())
        .then( data => {
            resolve(data.availability);
        }) 
        .catch( error => {
            reject(error);
        })
    })
};




export function GetDomainSuggestions(query) {
    return new Promise( (resolve, reject) => {
        const keyword = query ;

        const tlds = '.com,.net,.io,.org,.co,.app,.blog,.video,.review,.dev';

        let suggest   = axios.get(`https://sugapi.verisign-grs.com/ns-api/2.0/suggest?include-registered=false&tlds=${tlds}&include-suggestion-type=true&sensitive-content-filter=true&use-numbers=true&max-length=63&lang=eng&max-results=100&name=${keyword}&use-idns=auto&include-suggestion-type=true&use-dashes=true`);
		let addprefix = axios.get(`https://sugapi.verisign-grs.com/ns-api/2.0/add-prefix?include-registered=false&tlds=${tlds}&sensitive-content-filter=true&use-numbers=true&max-length=63&lang=eng&max-results=100&name=${keyword}&use-idns=auto&use-dashes=true`);
		let addsuffix = axios.get(`https://sugapi.verisign-grs.com/ns-api/2.0/add-suffix?name=${keyword}&tlds=${tlds}&lang=eng&max-length=63&use-numbers=true&use-idns=auto&use-dashes=true&sensitive-content-filter=false&include-registered=false&max-results=100`);
		let spinword  = axios.get(`https://sugapi.verisign-grs.com/ns-api/2.0/spin-word?include-registered=false&tlds=${tlds}&sensitive-content-filter=true&use-numbers=true&max-length=63&lang=eng&max-results=100&name=${keyword}&use-idns=auto`);
		

        let domainnames = [];


        axios.all([suggest, addprefix, addsuffix, spinword]).then(function(response){

          const mergeresults = [...response];
          //console.log(mergeresults);

          mergeresults.map( obj => {
            obj.data.results.forEach(item => domainnames.push(item))
          });
          resolve({ results: domainnames });

        }).catch(function(error){
            console.log(error);
            reject({ data: JSON.stringify(domainnames) });
        });
    });
}

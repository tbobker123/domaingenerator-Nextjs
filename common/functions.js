export const GetDomainStatus = async ( domain ) => {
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

export function saveTheDomain(elm)
{
  console.log(elm);
  let domain = elm;
  let v, d = localStorage.getItem('domains');
  console.log(d);
  if(d !== null){
    v = JSON.parse(d);
  } else {
    v = [];
  }

  v.push(domain);
  localStorage.setItem('domains',JSON.stringify(v));
  let c = listSavedDomains();
  //$("#countedSavedDomains").text(c.length);
}

export function listSavedDomains()
{
  let d = localStorage.getItem('domains');
  if(d !== null){
    return JSON.parse(d);
  } else {
    return [];
  }
}

export function removeSavedDomain(domain,item)
{
  let d = localStorage.getItem('domains');
  let v = JSON.parse(d);
  //console.log(v);
  var index = v.indexOf(domain);
  if (index > -1) {
    v.splice(index, 1);
  }

  localStorage.setItem('domains',JSON.stringify(v));
  $(item).parent().remove();
  let c = listSavedDomains();
  $("#countedSavedDomains").text(c.length);
}

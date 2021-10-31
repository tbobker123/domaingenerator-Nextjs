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

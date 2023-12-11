import styled from 'styled-components';
import Link from 'next/link'

  const extensions = [
    'com',
    'co',
    'info',
    'app',
    'mobi',
    'net',
    'xyz',
    'uk',
    'us',
    'biz',
    'org',
    'io',
    'co.uk',
    'cc',
    'in',
    'blog',
    'land',
    'shop'
  ];


const Extension = styled( ({ className, ...props }) => {

  const domain = props.domain + "." + props.ext;

  return (
    <div className={`col text-left border-bottom border-1 pb-1 d-flex justify-content-between ` + className} key={props.key}>
        
        
        <Link href={"https://www.namecheap.com/domains/registration/results/?domain=" + domain} data-domain={domain} className="generated-domain-name text-left" key={props.key} target="_blank" rel="noreferrer">

          <span className="m-1 fa-exclamation-circle">
            <i className={`fas fa-exclamation-circle`} style={{"display":"none"}}></i>
          </span>
          <span className="m-1 fa-check-circle">
            <i className={`fas fa-check-circle`} style={{"display":"none"}}></i>
          </span>
          <span>{domain}</span>

        </Link>
        
        <button className="p-0 m-0 border-0" style={{"background":"none"}} onClick={() => {props.saveTheDomain(domain)}}>
          <i className="fas fa-save" aria-hidden="true"></i>
        </button>
    </div>
  )
})`
  background: white;
  a{
    color:rgba(0, 0, 0, 0.85);
    font-size: 15px;
    text-decoration:none;
    font-weight:bold;
    display:block;
  }
  text-align: left;
  padding: 8px;
  background-color:#f5f7f6;
  .icon{
    display:none;
    margin-right: 10px;
  }
`;


const PopularExtensionsWrapper = styled(({ className, ...props }) => (
  <div className={className}>
  {extensions.map((item, index) => {
    return (
      <Extension key={index} ext={item} domain={props.domain} icon={props.icon} saveTheDomain={props.saveTheDomain} />
    )
  })}
  </div>
))`
  width: 1200px;
  margin: auto;
  margin-top: 30px;
  margin-bottom: 12vh;
  display: grid;
  align-items: center;
  grid-template-columns: reapeat(1,1fr)
  @media (min-width: 600px) {
    grid-template-columns: reapeat(2,1fr);
  }
  @media (min-width: 900px) {
    grid-template-columns: auto auto auto auto;
  }
  grid-gap: 10px;
  font-weight:bold;
  text-align:left;
`;

const PopularExtensions = styled( ({className, ...props}) => (
  <div className="container">
    <div className="row">
      <div className="col">
        <div style={{"height": "100px"}}></div>
      </div>
    </div>
    <div className="row">
      <div className="col">
        <h1 className="text-dark border-bottom border-5 pb-3"><i className="fas fa-plus-circle"></i> Popular Extensions</h1>
      </div>
    </div>
    <div className="row">
        <PopularExtensionsWrapper domain={props.domain} icon={props.icon} saveTheDomain={props.saveTheDomain} />
    </div>
  </div>
))``;

export default PopularExtensions;

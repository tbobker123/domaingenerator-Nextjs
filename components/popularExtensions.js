import styled from 'styled-components';
import AddCircleIcon from '@mui/icons-material/AddCircle';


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
    <div className={`col text-left border-bottom border-1 pb-1` + className} key={props.key}>
      <a data-domain={domain} className="generated-domain-name text-left" key={props.key} target="_blank" rel="noreferrer" href={"https://www.namecheap.com/domains/registration/results/?domain=" + domain}>
        {domain}
      </a>
    </div>
  )
})`
  background: white;
  a{
    color:black;
    font-size: 18px;
    text-decoration:none;
    font-weight:normal;
    display:block;
  }
  text-align: left;
  padding: 15px;
  background-color:#f5f7f6;
`;


const PopularExtensionsWrapper = styled(({ className, ...props }) => (
  <div className={className}>
  {extensions.map((item, index) => {
    return (
      <Extension key={index} ext={item} domain={props.domain} />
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
        <h1 className="text-dark border-bottom border-5 pb-3"><AddCircleIcon /> Popular Extensions</h1>
      </div>
    </div>
    <div className="row">
        <PopularExtensionsWrapper domain={props.domain} />
    </div>
  </div>
))``;

export default PopularExtensions;

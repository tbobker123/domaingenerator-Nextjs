import styled from 'styled-components';
import AddCircleIcon from '@mui/icons-material/AddCircle';

const DomainItem = styled(({ className, ...props }) => (
  <div className={`col ${className}`} key={props.key}>
    <a data-domain={props.domain} className="generated-domain-name" key={props.key} target="_blank" rel="noreferrer" href={"https://www.namecheap.com/domains/registration/results/?domain=" + props.domain}>
      {props.domain}
    </a>
  </div>
))`
  background:white;
  a{
    color:white;
    font-size: 18px;
    text-decoration:none;
    font-weight:normal;
  }
  text-align: left;
  padding: 15px;
  background: #f5f7f6;
`;


const ShowSuggestions = styled(({ className, ...props }) => (
  <div className={className}>
    {props.showsuggestions && props.showsuggestions.map((item,index)=>{
      return (
        <DomainItem key={index} domain={item} />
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
  grid-gap: 10px;
  font-weight:bold;
  text-align:left;
  grid-template-columns: reapeat(1,1fr)
  @media (min-width: 600px) {
    grid-template-columns: reapeat(2,1fr);
  }
  @media (min-width: 900px) {
    grid-template-columns: auto auto auto auto;
  }
`;

const ShowTheSuggestions = (props) => (
  <div className="container">
    <div className="row">
      <div className="col">
        <h1 className="text-dark border-bottom border-5 pb-3"><AddCircleIcon /> Suggested Domains</h1>
      </div>
    </div>
    <div className="row">
      <ShowSuggestions showsuggestions={props.suggestions} />
    </div>
  </div>
)


export default ShowTheSuggestions;

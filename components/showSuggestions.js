import styled from 'styled-components';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"; // Import the FontAwesomeIcon component
import { faCheckCircle, faExclamationCircle } from "@fortawesome/free-solid-svg-icons"; // import the icons you need

const DomainItem = styled(({ className, ...props }) => (
  <div className={`col ${className}`} key={props.key}>
    <a data-domain={props.domain} className="generated-domain-name" key={props.key} target="_blank" rel="noreferrer" href={"https://www.namecheap.com/domains/registration/results/?domain=" + props.domain}>
      <span className="icon facheckcircle"><FontAwesomeIcon icon={faCheckCircle} color="green"></FontAwesomeIcon></span>
      <span className="icon faexclationcircle"><FontAwesomeIcon icon={faExclamationCircle} color="orange"></FontAwesomeIcon></span>
      <span>{props.domain}</span>
    </a>
  </div>
))`
  background:white;
  a{
    color:rgba(0, 0, 0, 0.85);
    font-size: 15px;
    text-decoration:none;
    font-weight:bold;
  }
  span{
    margin-left: 5px;
  }
  text-align: left;
  padding: 8px;
  background: #f5f7f6;
  .icon{
    display:none;
    margin-right: 10px;
  }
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

import styled from 'styled-components';
import Link from 'next/link'

const DomainItem = styled(({ className, ...props }) => (
  <div className={`col ${className}  pb-1 d-flex justify-content-between`} key={props.key}>

  <Link href={"https://www.namecheap.com/domains/registration/results/?domain=" + props.domain} data-domain={props.domain} className="generated-domain-name" key={props.key} target="_blank" rel="noreferrer">
      <span className="m-1 fa-exclamation-circle">
        <i className={`fas fa-exclamation-circle`} style={{"display":"none"}}></i>
      </span>
      <span className="m-1 fa-check-circle">
        <i className={`fas fa-check-circle`} style={{"display":"none"}}></i>
      </span>
      <span>{props.domain}</span>
  </Link>

    <button className="p-0 m-0 border-0" style={{"background":"none"}} onClick={() => {props.saveTheDomain(props.domain)}}>
      <i className="fas fa-save" aria-hidden="true"></i>
    </button>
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
        <DomainItem key={index} domain={item} icon={props.icon}  saveTheDomain={props.saveTheDomain} />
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
        <h1 className="text-dark border-bottom border-5 pb-3"><i className="fas fa-plus-circle"></i> Suggested Domains</h1>
      </div>
    </div>
    <div className="row">
      <ShowSuggestions showsuggestions={props.suggestions} icon={props.icon} saveTheDomain={props.saveTheDomain} />
    </div>
  </div>
)


export default ShowTheSuggestions;

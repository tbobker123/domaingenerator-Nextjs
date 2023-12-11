import React, { useState, useEffect } from 'react';
import Modal from 'react-bootstrap/Modal'
import Button from 'react-bootstrap/Button'
import ListGroup from 'react-bootstrap/ListGroup'
import { GetDomainStatus } from '../common/functions';
import Link from 'next/link'

function getStyle(status) {
  // Define your styles based on the domain status
  switch (status) {
    case 0:
      return { backgroundColor: '#ffdbde' };
    case 3:
      return { backgroundColor: '#e1ffdb' }
    // Add other cases as needed
    default:
      return {};
  }
}


function SavedDomains(){

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => {
    getSavedDomains();
    setShow(true);
  }
  const [domainStatuses, setDomainStatuses] = useState({});
  const [domains, setDomains] = useState(["Nothing Saved"]);

  useEffect(() => {
    getSavedDomains();
  }, []);

  useEffect(() => {
    domains.forEach(domain => {
      GetDomainStatus(domain)
        .then(status => {
          setDomainStatuses(prevStatuses => ({ ...prevStatuses, [domain]: status }));
        })
        .catch(err => console.error("Error fetching domain status: ", err));
    });
  }, [domains]);

  const getSavedDomains = () => {
    const storedDomains = JSON.parse(localStorage.getItem("domains") || '[]');
    setDomains(storedDomains);
  }

  const removeDomain = (domainToRemove) => {
    const updatedDomains = domains.filter(domain => domain !== domainToRemove);
    localStorage.setItem("domains", JSON.stringify(updatedDomains));
    setDomains(updatedDomains); // Update state to re-render the component
  };

  return (
    <>
      <Button variant="primary" onClick={handleShow}>
        Saved Domains
      </Button>

      <Modal
        size="lg"
        aria-labelledby="contained-modal-title-vcenter"
        centered
        show={show} onHide={handleClose}
      >
        <Modal.Header closeButton>
          <Modal.Title id="contained-modal-title-vcenter">
            Saved Domains
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ListGroup>
            {domains.map((dn, index) => (
            
              <ListGroup.Item key={index} style={getStyle(domainStatuses[dn])}>
                <div className="d-flex justify-content-between">
                  <div>
                  <Link href={`https://www.namecheap.com/domains/registration/results/?domain=${dn}`} className="btn btn-primary">
                    {dn}
                  </Link>
                  </div>
                  <div>
                    <Link onClick={() => removeDomain(dn)} className="btn btn-danger">
                      X Remove
                    </Link>
                  </div>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default SavedDomains;

import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal'
import Button from 'react-bootstrap/Button'
import ListGroup from 'react-bootstrap/ListGroup'



const getSavedDomains = () => {
  let d = localStorage.getItem('domains');
  if(d !== null){
    return JSON.parse(d);
  } else {
    return [];
  }
}

function SavedDomains(){

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => {
    setShow(true);
  }

  const [domains, setDomains] = useState(["Nothing Saved"]);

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
            Saved domain list
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ListGroup>
          <ListGroup.Item></ListGroup.Item>
          </ListGroup>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default SavedDomains;

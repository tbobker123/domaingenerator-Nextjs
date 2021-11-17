import { useState, useRef } from 'react';

function SearchBox (props){

  const submitButton = useRef(null);
  const searchInput = useRef(null);


  return (
    <>

    <div className="container">
      <form ref={submitButton} onSubmit={props.handleSubmit}>
      <div className="input-group m-auto" style={{"maxWidth": "400px"}} ref={searchInput}>
        <input type="search" className="form-control rounded" placeholder="Search" aria-label="Search" aria-describedby="search-addon" name="name" />
        <button type="submit" className="btn btn-outline-primary">search</button>
      </div>
      </form>
    </div>
    </>
  )
}

export default SearchBox;

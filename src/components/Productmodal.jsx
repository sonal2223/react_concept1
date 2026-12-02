import React from 'react'

const Productmodal = ({ id, title, productname, description, buttonname}) => {
  return (
    <div>
       

<button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target={`#modal-${id}`}>
  {buttonname}
</button>


<div class="modal fade" id={`modal-${id}`} tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h1 class="modal-title fs-5" id="exampleModalLabel">{title}</h1>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <p><strong>Name:</strong> {productname}</p>
        <p><strong>Description:</strong> {description}</p>
        <p><strong>Button Name:</strong> {buttonname}</p>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <button type="button" class="btn btn-primary">Save changes</button>
      </div>
    </div>
  </div>
</div>
    </div>
  )
}

export default Productmodal
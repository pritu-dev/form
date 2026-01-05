import React from 'react';
import {Link} from "react-router-dom";

function Dashboard() {
  return (
    <>
        <div className='container'>
          <div className="row mt-3">
            <div className="col-6">
              <h2>Video Call</h2>

          <div className="box" style={{marginTop:"7rem",lineHeight:"2"}}>
              <h2 className='text-success'>Connect with your <br />Loved Ones</h2>
              <p >Cover a distance by video call</p>
              <button className='btn btn-primary'>Get Started</button>
          </div>
       </div>

            <div className="col-6">
               <div className="d-flex justify-content-end ">
                <Link to="/form"> <h5 className="me-3">Signup</h5></Link>
                <Link to="/login"> <h5 className="me-3">Login</h5></Link>
               </div>
            </div>
          </div>
        </div>
    </>
  )
}
 

export default Dashboard;
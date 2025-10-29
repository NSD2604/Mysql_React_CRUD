import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import { Link } from 'react-router-dom'


const Student = () => {
    const [student,setStudent]=useState([])
  useEffect(() => {
    axios
      .get("http://localhost:3300/")
      .then((response) => {
       setStudent(response.data);
       console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  const handleDelete=async(id)=>{
    try{
      axios.delete('http://localhost:3300/delete/'+id)
      window.location.reload();
    }catch(err){
      console.log(err);
    }
  }
  return (
    <div className='d-flex vh-100 justify-content-center align-items-center'>
        <div className='w-50 bg-white rounded'>
            <Link to='/create' className='btn btn-success'>ADD</Link>
            <table className='table'>
                <thead>
                    <tr>    
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        </tr>
                </thead>
                <tbody>
                    
                       {
                        student.map((stu,index)=>(
                            <tr key={index}>
                            <td>{stu.ID}</td>   
                            <td>{stu.Name}</td>
                            <td>{stu.Email}</td>
                            <td><Link to={`update/${stu.ID}`} className='btn btn-primary'>Update</Link></td>
                            <td><button className='btn btn-danger ms-2' onClick={()=>handleDelete(stu.ID)}>Delete</button></td>
                           </tr>
                        ))
                       }
                        
                        </tbody>
            </table>
        </div>
     
    </div>
  )
}

export default Student

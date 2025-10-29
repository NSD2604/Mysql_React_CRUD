import React from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'

const Update = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const {id}=useParams();
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        axios.put('http://localhost:3300/update/'+id, {
    
            name,
             email
        }).then((res) => {
            console.log(res +"Hii");
            navigate('/');
        }).catch((err) => { console.log(err); });
    }
    return (
        <div className='d-flex vh-100 vw-100 bg-primary ms-10 mb-10 me-10 justify-content-center align-items-center'>
            <div className='w-50 bh-white rounded p-3'>
                <form onSubmit={handleSubmit}>
                    <label htmlFor='name'>Name</label>
                    <input type="text" className='form-control' onChange={(e) => setName(e.target.value)} />
                    <label htmlFor='email'>Email</label>
                    <input type="email" className='form-control' onChange={(e) => setEmail(e.target.value)} />
                    <button className='btn btn-success mt-3'>Update</button>
                </form>
            </div>
        </div>
    )
}

export default Update

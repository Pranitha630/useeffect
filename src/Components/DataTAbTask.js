import axios from 'axios';
import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component';

function DataTAbTask() {
     const[user,setUser]=useState()
     const [data, setData] = useState({
      categoryId:0,
      category:"",
      description:"",
      createdBy:1
     })
 function getUser(){
 axios.get('http://208.109.34.247:8012/Category/GetAllCategories')
 .then(res=>{
    console.log(res.data);
    
    setUser(res.data.categoryList)
    console.log(user);
    
 })}

 useEffect(getUser,[])

 const handleChange = (e) => {
  setData({...data, [e.target.name]:e.target.value})
  
 }
 

 const  handleSubmit = (e) => {
  e.preventDefault()
  axios.post("http://208.109.34.247:8012/Category/InsertCategory",data)
  .then(res => {
    console.log(res.data);
    alert("data saved")
    getUser()
    setData({
      category:"",
      description:""
    })
    
  })
  .catch(err => {
    console.log(err);
    alert("error ocuured")
    
  })


  
 }
 

 const columns=[
        {
            name:"categoryId",
            selector: row => row.categoryId,
             sortable:true
        },
        {
            name:"category",
            selector: row => row.category,
            
        },
        {
            name:"description",
            selector: row => row.description
        },
        {
            name:"deletedOn",
            selector: row => row.deletedOn
        },
         {
            name:"removedRemarks",
            selector: row => row.removedRemarks
        },
         {
            name:"createdBy",
            selector: row => row.createdBy
        }

    ]
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type='text'  name='category' value={data.category} onChange={handleChange}></input>
        <input type='text' name='description' value={data.description} onChange={handleChange}></input>
        <button>submit</button>
      </form>
    <DataTable 
       columns={columns}
       data={user}
        highlightOnHover
  />
    </div>
  )
}

export default DataTAbTask

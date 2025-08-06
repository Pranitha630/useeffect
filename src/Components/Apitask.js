import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card';

function Apitask() {
    const[post,setPost]=useState()

    function getApi(){
        axios.get('https://dummyjson.com/recipes')
            .then(res=>{
                 console.log(res.data);
                
                setPost(res.data.recipes)
            })
        
    }
       useEffect(getApi,[])
  return (
    <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)', gap:'20px'}}>
        {post&&post.map(p=>(
     <Card className='postss' style={{ width: '18rem',border:'1px solid' }}>
      <Card.Body>
       <center> <Card.Title ><h3>{p.name}</h3></Card.Title>
        <img style={{height:'100px',width:'100px'}} src={p.image}/><br></br>
       <h3 >Rating:{p.rating}</h3>
       </center>
      </Card.Body>
     <center><button style={{ width:'100px',height:'30px',marginBottom:'20px',backgroundColor:'orangered'}}>BUY</button></center> 
    </Card>
        )) }
    </div>
  )
}

export default Apitask


    
            
 

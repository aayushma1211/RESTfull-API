import { useEffect, useState } from 'react'
import styles from'./Dog.module.css'
export default function Animal(props){
    const[animal_data,setAnimal] = useState([])
    useEffect(()=>{
    fetch('http://127.0.0.1:8000/api/animals/',{
        method:'GET',

    })
    .then(res=>res.json())
    .then(data=>{console.log(data)
         setAnimal(data)
    })
},[])

    return(
        <>
        <article>
            <h1>{props.title}</h1>
            {animal_data.map((element)=>
            <div key ={element.id}>
                <h3>{element.name}</h3>
                <img src ={element.photo}
                    style={{width:'200px',height:'auto'}}/>
                    <p>{element.description}</p>
                
            </div>
            )}
            
        </article>
        </>
    )
}
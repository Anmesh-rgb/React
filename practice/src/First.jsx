import data from "./api/prac.json"   
import React from "react";
function First(){

    return(<>
    {data.map((sub) => {
    
        return (<li key={sub.id}>
            <img src={sub.photo} alt="baaf" height={"200px"} width={"300px"}/>
            <h2>Name: {sub.name}</h2>
            <h3>Artest: {sub.artist}</h3>
            <h4>realease date : {sub.releaseDate}</h4>
            <a href={sub.link} target="_blank">
                 <button >Listen Now</button>
            </a>
            
        </li>
        )})}


    </>)
}
export default First;
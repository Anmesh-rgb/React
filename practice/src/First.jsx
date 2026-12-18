import data from "./api/prac.json"   
import React from "react";
function First(){

    return(<>
        <li key={data[0].id}>
            <img src={data[0].photo} alt="baaf" height={"200px"} width={"300px"}/>
            <h2>Name: {data[0].name}</h2>
            <h3>Artest: {data[0].artist}</h3>
            <h4>realease date : {data[0].releaseDate}</h4>
            <a href={data[0].link} target="_blank">
                <button >Listen Now</button>
            </a>
        </li>


    </>)
}
export default First;
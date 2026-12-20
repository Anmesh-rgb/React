import data from "./api/prac.json"   
import React from "react";
import "./First.css";
import Card from "./components/card";
function First(){

    return(<>
    <ul>
    {data.map((sub) => {
        return <Card key= {sub.id} sub = {sub}/>

        })}
    </ul>

    </>)
}
export default First;
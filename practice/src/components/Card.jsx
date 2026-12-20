const Card = (props) =>{


           return (<>
            
        <li key={props.sub.id}>
            <img src={props.sub.photo}
             alt={props.sub.name} 
             height={"200px"}
              width={"300px"}/>
              
            <h2>Name: {props.sub.name}</h2>
            <h3>Artest: {props.sub.artist}</h3>
            <h4>realease date : {props.sub.releaseDate}</h4>
            <a href={props.sub.link} target="_blank">
                 <button >Listen Now</button>
            </a>
            
        </li>
        </>
        )
}
export default Card;
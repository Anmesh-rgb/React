function Info(){
        let todo = "hi my self anmsh niraula how are youiusgauiguasigxg aajusiughdsiug";
        let date = "00/00/0000";
               

    return(
        <>
        <div style={{
            display : "flex",
            justifyContent : "space-between"
        }}>
        <span style={{
            width : "170px",
            display : "flex",
            border : "1px solid black",
            justifyContent : "center",
            padding : "5px"
        }}>
            <p>{todo}</p>

         </span>  
         <h3 style={{
            alignSelf : "center"
         }}>{date}</h3>


         <button style={{
            height : " 30px",
            backgroundColor : " red",
            color : " white",
            border : "0px",
            borderRadius : "25px",
            alignSelf : "center"
         }}>Delete</button>

         </div>         


       
        </>

    )
}
export default Info;
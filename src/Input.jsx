function Input (){

    function ind(){
        let todo = input.value;
        console.log(todo);
       
        
    }
    return(
        <>
        <div id="container" style={{
             width : '30dvw', 
             display : "flex",
             justifyContent : "space-between",
             justifySelf:"center", 
             
             }}>
        <input  style={{ width : "175px"}} type="text" placeholder="Please enter your ToDo"/>
        <input type="date" />
        <button style={{
            height : " 30px",
            backgroundColor : " green",
            color : " white",
            border : "0px",
            borderRadius : "25px" }}>Submit</button>
       
        
                    
        </div>
        </>

    )
}
export default Input;
import { useState } from "react";
function ShowHede(){
const [show,SetShow]=useState(false);
    

    return(
        <div>
            <button onClick={()=>SetShow(!show)}> {!show}
            {show ? "Hide Text" : "Show Text"}
            </button>
          {show && <p>This is the text that can be shown or hidden!</p>} 
          <p>our rwandan as country is so beutiful</p>
        </div>
    );
}


export default ShowHede;
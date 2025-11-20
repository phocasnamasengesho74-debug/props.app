import { useState } from "react";
function Tabs(){
    const[ActiveTabs,SetActiveTabs]= useState("Home")
    return(
        <div>
<button onClick={() =>SetActiveTabs("Home")}  >Home</button>
<button onClick={() =>SetActiveTabs("About")}  >About</button>
<button onClick={() =>SetActiveTabs("Contact")} >Contact</button>
<div>
    {ActiveTabs ==="Home"&& <h>This is Home page</h>}
    {ActiveTabs === "About" &&<h> about US : We love react!</h>}
    {ActiveTabs ==="Contact"&& <h>Countact Us At :example@gmail.com</h>}
</div>
        </div>
    );
}
export default Tabs;
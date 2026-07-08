import { useNavigate } from "react-router-dom";
function Buttonnav(){
    const navigate =useNavigate()
    return (<div>
    <button onClick={()=>{navigate("/media")}} style={{color:"purple", backgroundColor:"plum"}}>Media</button>
    </div>)
}
export default Buttonnav;
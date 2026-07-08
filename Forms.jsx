import {useState} from "react"
import "./Forms.css"
function Forms(){
    const [formdata,setFormdata]=useState({email:"",full_name:""})
    function handleChange(e){
        const {name,value}=e.target;
        setFormdata({
            ...formdata,
            [name]:value
        })

    }
    function handleSubmit(e){
        e.preventDefault()
        console.log(formdata)

    }
    return(<div className="form-container">
        <form className="form-box">
            <label style={{color:"plum",backgroundColor:"olive"}}>email</label><br/>
            <input type="email" name="email" value={formdata.email} onChange={handleChange}/><br/><br/>
            <label style={{color:"plum",backgroundColor:"olive"}}>full_name</label><br/>
            <input type="text" name="full_name" value={formdata.full_name} onChange={handleChange}/><br/><br/>
            <button onClick={handleSubmit} style={{color:"peru",backgroundColor:"olive"}}>Submit</button>
        </form>


    </div>)
}
export default Forms
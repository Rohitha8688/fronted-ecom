import { useContext, useEffect } from "react"
import { useNavigate } from "react-router-dom"    
import Cookies from "js-cookie"
import Ct from "./Ct.jsx"

const Logout = () => {
  let navigate=useNavigate()
  let obj=useContext(Ct)
  useEffect(()=>{
    Cookies.remove("logininfo")
    obj.updstate({"token":"","uid":"","name":"","role":"","count":0})
    setTimeout(()=>{
      window.location.href = "/"
    }, 300)
  },[])

  return (
    <div style={{padding:"20px", textAlign:"center"}}>
      <h2>Logging out...</h2>
      <p>Redirecting to home...</p>
    </div>
  )
}

export default Logout
import axios from "axios"
import { useState, useEffect, useContext } from "react"
import { useParams,useNavigate } from "react-router-dom"
import Cookies from "js-cookie"
import Ct from "./Ct.jsx"

const Edit = () => {
  let [data,setData]=useState({"title":"","desc":"","cat":"","price":"" })
  let [img,setImg]=useState(null)
  let {id}=useParams()
  let [f,setF]=useState(false)
  let navigate=useNavigate()
  let obj=useContext(Ct)
  
  let fun=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
  }
  
  useEffect(()=>{
    let info=Cookies.get("logininfo")
    if(info==undefined)
    {
      navigate("/login")
    }
    else{
      info=JSON.parse(info)
      obj.updstate(info)
      if(info.role!="admin")
      {
        navigate("/")
      }
    }
    axios.get(`https://backend-ecom-3.onrender.com/getprodbyid/${id}`).then((res)=>{
      setData(res.data)
    })
  },[f]) 
  
  let upddet=()=>{
    let cookieData=Cookies.get("logininfo")
    if(cookieData){
      let y=JSON.parse(cookieData)
      let upddata={...data}
      delete upddata.comm
      delete upddata.avgrt
      axios.put("https://backend-ecom-3.onrender.com/updateprod",upddata,{"headers":{"authorization":y.token}}).then(()=>{
        setF(!f)
      }).catch(()=>alert("Error updating product"))
    }
  }
  
  let updateImage=()=>{
    let cookieData=Cookies.get("logininfo")
    if(cookieData && img){
      let y=JSON.parse(cookieData)
      let fd=new FormData()
      fd.append("_id",data._id)
      fd.append("img",img)  
      axios.put("https://backend-ecom-3.onrender.com/updateprodimg",fd,{"headers":{"authorization":y.token}}).then(()=>{
        navigate(`/km/${data._id}`)
      }).catch(()=>alert("Error updating image"))
    }
  }
  
  return (
    <div>
      <div>
        <h1>Update Product Details:</h1>
        <input type="text" placeholder="Title" value={data.title} onChange={fun} name="title"/><br/>
        <input type="text" placeholder="Description" value={data.desc} onChange={fun} name="desc"/><br/>
        <input type="text" placeholder="Category" value={data.cat} onChange={fun} name="cat"/><br/>
        <input type="number" placeholder="Price" value={data.price} onChange={fun} name="price"/><br/>
    <button type="button" onClick={upddet}>Update Product</button>

      </div>
      <div>
        <h1>Update Prod image</h1>
        <input type="file" onChange={(e)=>setImg(e.target.files[0])}/><br/>
        <button type="button" onClick={updateImage}>Update Image</button>

       
      </div>
    </div>
  )
}

export default Edit
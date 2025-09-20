import { useEffect, useState } from "react"
import User from "./user"

const App = () => {

  const [user, setUser] = useState({})
  const [users,setUsers]=useState([])

 useEffect(()=>{
  User.getData().then(x=>setUsers(x.data))
 },[])

  const addUser = () =>{
     users.push(user)
     setUser({"username":"","email":"","password":""})
  }
  const deleteUser=(user)=>{
 let c=confirm("Are you sure")
 if(c){
  let newusers=users.filter(x=>x!=user) 
  setUsers(newusers)
 }
  }
  return <>
    
     
    <div>
      
    </div>

    <input type="text" name="username" id="username" value={user.username}onInput={e => setUser({...user,"username": e.target.value })} className="form-control" />
    <input type="text" name="email" id="email" value={user.email}onInput={e => setUser({...user,"email": e.target.value })} className="form-control" />
    <input type="text" name="password" id="password" value={user.password}onInput={e => setUser({...user,"password": e.target.value })} className="form-control" />
    <button className="btn btn-success" onClick={addUser}>Add User</button>

    <h1>Hello React</h1>
   
   <div
    className="table-responsive"
   >
    <table
      className="table table-primary"
    >
      <thead>
        <tr>
          <th scope="col">Username</th>
          <th scope="col">email</th>
          <th scope="col">password</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map(u=>(
          <tr>
            <td>{u.username}</td>
            <td>{u.email}</td>
            <td>{u.password}</td>
            <td>
              <input type="button" onClick={e=>deleteUser(u)} value="delete" className="btn btn-danger"/>
            </td>
          </tr>
        ))}
    
      </tbody>
    </table>
   </div>
   
  </>
}   

export default App
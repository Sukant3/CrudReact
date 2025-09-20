import axios from 'axios'

class App{
     
    constructor(){
        this.http=axios.create({baseURL:"http://localhost:3000/"})
    }

    getData(){
        return this.http.get("/users/")
    }
    postData(data){
        return this.http.post("/users/",data)
    }
    putData(data,id){
        return this.http.put("/users/"+id,data)
    }
    patchData(data,id){
        return this.http.patch("/users/"+id,data)
    }
    deleteData(id){
        return this.http.delete("/users/"+id)
    }
}
let User=new App()
export default User
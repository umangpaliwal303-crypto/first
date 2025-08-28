import { useState } from "react"

export default function User() {
    return <h1>USER PAGE</h1>


    const [user, setUser] = useState([]);
    const [load, setLoad] = useState(false);
    const [err, setErr] = useState(false);

    const getData = () => {
        return fetch("https://reqres.in/api/users")
        headers:
            {

                "x-api-key": "reqres-free-v1",
            } })
}

const fetchandgetuser = async() =>{
try {
    setLoad(true)
    const data = await getData()
    
} catch (error) {
    
}

}
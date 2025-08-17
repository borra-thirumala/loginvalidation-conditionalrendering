import React from 'react'

const Login = ({val}) => {
    console.log(val)
  
    if(val.username === "Thirumala" && val.password === "123456"){
        return <h1>Login successful</h1>
    }
    else{
        return <>Invalid Credentials</>
    }
}

export default Login
import Login from './Login'

const Details = ({val}) => {
    let detail={
        username:"Thirumala",
        password:"123456"
    }
    return(
        <>
        <Login val={detail}/>
        </>
    )
}
export default Details
import React,{Component} from 'react'

export default class Counter extends Component{
    constructor(props){
        super(props)
        this.state={
            count:0
        }
    }

    handleDecrement=()=>{
        console.log("called")
        if (this.state.count>0){
            this.setState({count:this.state.count-1})
        }
        else{
            this.setState({count:0})
        }

    }
    render(){
        return(
            <div>
                hello from Counter
                <h1>Count:{this.state.count}</h1>
                <button onClick={()=>this.setState({count:this.state.count+1})}>Increment</button>
                <button onClick={this.handleDecrement}>Decrement</button>
            </div>
        )
    }
}
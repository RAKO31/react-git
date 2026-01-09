
import { useState } from "react"
import Alert from "./components/Alert"
import Button from "./components/Button"


function App() {
    const [isClicked,setIsClicked] = useState(false);

    return( 
        <div>
        <Button handleonClick={()=>setIsClicked(true)} colors="primary">
                My Button
        </Button>
        {isClicked && <Alert onClose={()=>setIsClicked(false)}>My Alert</Alert>}
        </div>
    ) 

}


export default App

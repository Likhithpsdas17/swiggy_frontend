import { useRouteError } from "react-router-dom";

function Error(){

    const err = useRouteError();
    console.log(err.data, err.status,"err")
    
    return(
        <div>
            <h1>Error While Surffing The Page</h1>
            <h1>{err.data}</h1>
            <h1>{err.status}</h1>
            <h1>{err.statusTex}</h1>
        </div>
    )
}
export default Error;
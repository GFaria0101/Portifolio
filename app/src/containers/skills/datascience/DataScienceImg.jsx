import React, {useRef} from "react";
import useLottie from '../../../components/useLottie';

export default function DataScienceImg(){
    const container = useRef(null)
    useLottie(container, 'lottie-files/skills/datascience/data3.json')
    return (
      <div className="App">
        <div className="container" ref={container}></div>
      </div>
    );
  
}

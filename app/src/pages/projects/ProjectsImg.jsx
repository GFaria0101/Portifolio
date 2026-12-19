import React, {useRef } from "react";
import useLottie from '../../components/useLottie';
export default function ProjectsImg(){

    const container = useRef(null)
    useLottie(container, 'lottie-files/projects/projects.json')
    return (
      <div className="App">
        <div className="container" ref={container}></div>
      </div>
    );
  
}

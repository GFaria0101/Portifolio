import React, {useRef } from "react";
import useLottie from '../../components/useLottie';
export default function EducationImg(){

    const container = useRef(null)
    useLottie(container, 'lottie-files/EduEx/edu4.json')
    return (
        <div className="container" ref={container}></div>
    );
  
}

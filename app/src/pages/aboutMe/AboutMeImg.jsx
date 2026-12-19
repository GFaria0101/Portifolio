import React, {useRef } from "react";
import useLottie from '../../components/useLottie';
export default function AboutMeImg(){

    const container = useRef(null)
    useLottie(container, 'lottie-files/aboutMe/about2.json')
    return (
        <div className="container" ref={container}></div>
    );
  
}

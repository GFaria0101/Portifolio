import React, {useRef } from "react";
import useLottie from '../../components/useLottie';
export default function AddressImg(){

    const container = useRef(null)
    useLottie(container, 'lottie-files/contact/cont.json')
    return (
      <div className="App">
        <div className="container" ref={container}></div>
      </div>
    );
  
}

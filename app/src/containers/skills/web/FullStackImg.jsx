import React, {useRef} from "react";
import useLottie from '../../../components/useLottie';
export default function FullStackImg(){
    const container = useRef(null)
    useLottie(container, 'lottie-files/skills/web/web.json')
    return (
      <div className="App">
        <div className="container" ref={container}></div>
      </div>
    );
}

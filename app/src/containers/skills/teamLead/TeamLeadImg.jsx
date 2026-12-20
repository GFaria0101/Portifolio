import React, {useRef } from "react";
import useLottie from '../../../components/useLottie';
export default function TeamLeadImg(){
    const container = useRef(null)
    useLottie(container, 'lottie-files/skills/teamLead/team_lead.json')
    return (
      <div className="App">
        <div className="container" ref={container}></div>
      </div>
    );
  
}

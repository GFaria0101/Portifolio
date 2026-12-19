import React, {useRef } from "react";
import useLottie from '../../../components/useLottie';
// import data from "./data.svg"
// for animated svgs use json file
export default function TeamLeadImg(){
    const container = useRef(null)
    useLottie(container, 'lottie-files/skills/teamLead/team_lead.json')
    return (
      <div className="App">
        <div className="container" ref={container}></div>
      </div>
    );
  
}

// for static svgs
// class DesignImg extends Component {
//   render() {
//     return (
//       <div className="App">
//         <div className="container">
//       <img src={data} alt="" width="450"/>
//       </div>
//       </div>
//     );
//   }
// }

// export default DesignImg;
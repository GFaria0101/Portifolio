import React, {useRef} from "react";
import useLottie from '../../../components/useLottie';
// import React, {useRef,useEffect,Component } from "react";
export default function FullStackImg(){
    const container = useRef(null)
    useLottie(container, 'lottie-files/skills/web/web.json')
    return (
      <div className="App">
        <div className="container" ref={container}></div>
      </div>
    );
}


//for static images
// class FullStackImg extends Component {
//     render() {
//       return (
//         <div className="App">
//           <div className="container">
//         <img src={data} alt="" width="450"/>
//         </div>
//         </div>
//       );
//     }
//   }
//
//   export default FullStackImg;
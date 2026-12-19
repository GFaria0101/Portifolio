import React, {useRef} from "react";
import useLottie from '../../../components/useLottie';
// import {useRef } from "react";

//for animated svgs use json file
export default function DataScienceImg(){
    const container = useRef(null)
    useLottie(container, 'lottie-files/skills/datascience/data3.json')
    return (
      <div className="App">
        <div className="container" ref={container}></div>
      </div>
    );
  
}


//for static svgs
// class DataScienceImg extends Component {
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

// export default DataScienceImg;
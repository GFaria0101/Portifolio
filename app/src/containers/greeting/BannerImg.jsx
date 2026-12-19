import React, {useRef } from "react";
import useLottie from '../../components/useLottie';
// import { Component } from "react";
// import banner from "./greeting-01.svg"

//for animated svgs use json file
export default function BannerImg(props){
    const container = useRef(null)
    const {className} = props;
    useLottie(container, 'lottie-files/greeting/back.json', {height: '1024px'})
    return (
      <div className="App">
        <div className={"container "+className} ref={container} ></div>
      </div>
    );
}

// //for static svgs
// class BannerImg extends Component {
//   render() {
//     return (
//       <div className="App">
//         <div className="container">
//       <img src={banner} alt="" width="550" />
//       </div>
//       </div>
//     );
//   }
// }
// export default BannerImg;
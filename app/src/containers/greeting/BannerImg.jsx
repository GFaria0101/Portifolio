import React, {useRef } from "react";
import useLottie from '../../components/useLottie';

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

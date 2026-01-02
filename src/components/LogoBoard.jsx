import LogoCard from './LogoCard';

import azure from '../assets/logo/1Azure.svg';
import cpp from '../assets/logo/2cpp.svg';
import qt from '../assets/logo/3qt.svg';
import linux from '../assets/logo/4linux.svg';
import git from '../assets/logo/5Git.svg';
import java from '../assets/logo/6Java.svg';
import html from '../assets/logo/7HTML5.svg';
import css from '../assets/logo/8CSS3.svg';
import js from '../assets/logo/9JavaScript.svg';
import docker from '../assets/logo/10docker.svg';
import nodejs from '../assets/logo/11Nodejs.svg';
import reactLogoSrc from '../assets/logo/12React.svg';
import twcss from '../assets/logo/13TailwindCSS.svg';
import fastapi from '../assets/logo/14FastAPI.svg';
import python from '../assets/logo/16Python.svg';
import numpy from '../assets/logo/17NumPy.svg';
import pandas from '../assets/logo/18Pandas.svg';
import sckl from '../assets/logo/19scikit-learn.svg';
import keras from '../assets/logo/20Keras.svg';
import tfflow from '../assets/logo/21TensorFlow.svg';
import pytorch from '../assets/logo/22PyTorch.svg';
import onnx from '../assets/logo/23ONNX-logo.svg';

function LogoBoard() {
        const srcList = [
            azure,
            cpp,
            qt,
            linux,
            git,
            java,
            html,
            css,
            js,
            docker,
            nodejs,
            reactLogoSrc,
            twcss,
            fastapi,
            python,
            numpy,
            pandas,
            sckl,
            keras,
            tfflow,
            pytorch,
            onnx,
        ]
        
        const nameList = [
            "Azure",
            "C++",
            "Qt",
            "Linux",
            "Git",
            "Java",
            "HTML",
            "CSS",
            "JavaScript",
            "Docker",
            "Node.js",
            "React",
            "TailwindCSS",
            "FastAPI",
            "Python",
            "NumPy",
            "Pandas",
            "Scikit-learn",
            "Keras",
            "TensorFlow",
            "PyTorch",
            "ONNX"
        ]
    const generateUUID = () => {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            var r = Math.random() * 16 | 0;
            var v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }
    return (
        <div className="flex flex-wrap gap-2 p-1 min-w-36">
            {
                srcList.map((src, index) => {
                    return (
                        <LogoCard key={generateUUID()}>
                            <div className='overflow-hidden bg-transparent w-full p-1'>
                                 <img src={src} className="p-1"></img>
                            </div>
                            <div className='text-main-text font-bold'>{nameList[index]}</div>
                        </LogoCard>
                    )
                })
            }
        </div>
    );
}

export default LogoBoard;
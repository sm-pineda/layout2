import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function TopSides() {
    return <div className="top-sides"></div>    
}

function TopCenter() {
    return <div className="top-center">
        <TopCenterBox name="Sophia"/>
        <TopCenterBox name="Pineda"/>
    </div>;
}

function TopCenterBox(props) {
    return <div className="top-center-box">{props.name}</div>;
}

function TopRow() {
    return <div className="top-row">
        <TopSides />
        <TopCenter />
        <TopSides />
    </div>;
}

function BottomSides() {
    return <div className="bottom-sides"></div>    
}

function BottomCenterBox(props) {
    return <div className="bottom-center-box">{props.name}</div>;    
}

function BottomRow() {
    return <div className="bottom-row">
        <BottomSides />
        <BottomCenterBox name="C-PCIT9" />
        <BottomCenterBox name="IT3A" />
        <BottomSides />
    </div>;
}

function App() {
  return (
    <div class="main-container">

        <TopRow />

            <div class="middle-row">
                <div class="middle-left"></div>
                <div class="middle-right">
                    <div class="middle-right-box-up"></div>
                    <div class="middle-right-box-down"></div>
                </div>
            </div>

        <BottomRow />

    </div>
      )
}

export default App
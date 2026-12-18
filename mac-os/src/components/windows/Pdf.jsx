import React from 'react'
import Window from "./Window";
import './pdf.scss'

const Pdf = ({windowName, setWindowState}) => {
  return (
    <Window windowName={windowName} setWindowState={setWindowState}>
         <div className='resume-window'>
            <embed src="/dummy.pdf" frameBorder="0"></embed>
         </div>
    </Window>
  )
}

export default Pdf

import React from 'react'
import Window from './Window';
import './spotify.scss'


const Spotify = ({windowName, setWindowState}) => {
  return (
   <Window width='25vw' windowName={windowName} setWindowState={setWindowState}>
     <div className="spotify-window">
       <iframe data-testid="embed-iframe" style={{borderRadius:"5px"}} src="https://open.spotify.com/embed/artist/4YRxDV8wJFPHPTeXepOstw?utm_source=generator&theme=0" width="100%" height="352" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
     </div>
   </Window>
  )
}

export default Spotify

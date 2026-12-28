import React, {useState} from 'react';
import './overdrive.css';
export default function OverdriveHeader({bookingUrl='/book-service',homeUrl='/',engageUrl='https://topspeedserviceos.com/overdrive'}) {
 const [boost,setBoost]=useState(false);
 const engage=()=>{setBoost(true);window.setTimeout(()=>{window.location.href=engageUrl},450)};
 return <header className={'ts-header'+(boost?' ts-boost':'')}>
 <div className="ts-top"><a className="ts-brand" href={homeUrl}><span className="gts-lockup"><span className="gts-name">GET TOP <span className="gts-speed">SPEED.</span></span><span className="gts-sub">Service. Technology. Intelligence.</span><span className="gts-tag">Everything for appliances. Everything connected.</span></span></a><div className="ts-lights" aria-hidden="true"><i/><i/><i/></div><div className="ts-gauge" aria-hidden="true"><svg viewBox="0 0 160 100"><path d="M15 80 A65 65 0 0 1 145 80" fill="none" stroke="#45474c" strokeWidth="10"/><path d="M126 34 A65 65 0 0 1 145 80" fill="none" stroke="#ff3030" strokeWidth="10"/>{Array.from({length:9},(_,i)=><path key={i} d="M80 16 V26" stroke="white" strokeWidth="2" transform={`rotate(${i*22.5-90} 80 80)`}/>)}<g className="ts-needle"><path d="M80 80 L80 24" stroke="#ff3030" strokeWidth="4"/><circle cx="80" cy="80" r="5" fill="white"/></g><g fill="white" fontSize="10"><text x="12" y="96">0</text><text x="69" y="42">120</text><text x="132" y="96">240</text></g></svg><b>OVERDRIVE</b></div></div>
 <div className="ts-road" aria-hidden="true"><div className="ts-lanes"/><div className="ts-streak"/><div className="ts-streak ts-second"/></div>
 {/* Malfunction fix 2026-12-18: the duplicate BOOK SERVICE anchor that
     sat in this bar (a second red booking button beside the main nav's)
     is removed — one booking button per header (the nav's BOOK SERVICE).
     The ENGAGE OVERDRIVE TV button keeps its boost behaviour. */}
 <div className="ts-bottom"><span style={{display:'flex',flexDirection:'column',lineHeight:1.3}}><b style={{letterSpacing:'.04em'}}>GET TOP <span style={{color:'#ff3030'}}>SPEED.</span></b><small style={{opacity:.88,fontSize:'11px',letterSpacing:'.05em'}}>Service. Technology. Intelligence. Everything for appliances. Everything connected.</small></span><button type="button" aria-pressed={boost} onClick={engage}>{boost?'OVERDRIVE TV ACTIVE':'ENGAGE OVERDRIVE TV'}</button></div></header>;
}

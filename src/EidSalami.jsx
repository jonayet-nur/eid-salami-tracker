import { useState } from "react";

/* ═══════════════════════════════════════════════
   STYLES
═══════════════════════════════════════════════ */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Nunito:wght@400;600;700;800;900&display=swap');
  *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
  :root{
    --gold:#C9A84C;--gold-lt:#F0CC6E;
    --g0:#0B3528;--g1:#134535;--g2:#1C6347;--g3:#26875F;
    --cream:#FEF9EE;--txt:#0B3528;--mid:#3a5a4a;--muted:#7a9a88;
    --bkash:#E2136E;--nagad:#F7941D;--rocket:#8B2FC9;
    --sh:0 8px 40px rgba(0,0,0,.32);--r:18px;
  }
  body{font-family:'Nunito',sans-serif;background:var(--g0);min-height:100vh;overflow-x:hidden}

  /* BG */
  .bg{position:fixed;inset:0;z-index:0;overflow:hidden;
    background:radial-gradient(ellipse at 15% 0%,rgba(201,168,76,.1),transparent 55%),
               radial-gradient(ellipse at 85% 100%,rgba(26,99,71,.28),transparent 55%),var(--g0)}
  .bg-dots{position:absolute;inset:0;
    background-image:radial-gradient(circle,rgba(201,168,76,.07) 1px,transparent 1px);
    background-size:34px 34px}
  .star{position:absolute;border-radius:50%;background:var(--gold-lt);opacity:0;
    animation:twinkle var(--d) var(--dl) infinite ease-in-out}
  @keyframes twinkle{0%,100%{opacity:0;transform:scale(.5)}50%{opacity:.65;transform:scale(1.3)}}

  /* PAGE */
  .page-wrap{position:relative;z-index:1;min-height:100vh;width:100%;
    display:flex;justify-content:center;align-items:flex-start}
  .page{width:100%;max-width:560px;display:flex;flex-direction:column;
    align-items:center;padding:36px 16px 80px}

  /* HEADER */
  .hdr{text-align:center;margin-bottom:22px;animation:dn .65s ease both}
  @keyframes dn{from{opacity:0;transform:translateY(-20px)}to{opacity:1;transform:translateY(0)}}
  .moon{font-size:2.8rem;display:block;margin-bottom:4px;
    filter:drop-shadow(0 0 14px #C9A84C);animation:fl 3.5s ease-in-out infinite}
  @keyframes fl{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
  .hdr h1{font-family:'Amiri',serif;font-size:clamp(1.7rem,5vw,2.7rem);
    color:var(--gold-lt);text-shadow:0 0 28px rgba(201,168,76,.5);line-height:1.1}
  .hdr .sub{font-size:.7rem;letter-spacing:3px;text-transform:uppercase;
    color:rgba(254,249,238,.4);margin-top:6px}

  /* CARD */
  .card{background:linear-gradient(155deg,rgba(254,249,238,.97),rgba(255,255,255,.91));
    border:1.5px solid rgba(201,168,76,.36);border-radius:var(--r);padding:22px 20px;
    width:100%;max-width:528px;box-shadow:var(--sh),inset 0 1px 0 rgba(255,255,255,.55);
    margin-bottom:14px;animation:up .75s .18s ease both}
  @keyframes up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}

  /* STEP BADGE */
  .step-badge{display:inline-flex;align-items:center;gap:7px;margin-bottom:14px;
    background:var(--g0);color:var(--gold-lt);border-radius:20px;
    padding:5px 13px;font-size:.72rem;font-weight:900;letter-spacing:.5px}
  .step-num{width:20px;height:20px;background:var(--gold-lt);color:var(--g0);
    border-radius:50%;display:flex;align-items:center;justify-content:center;
    font-size:.72rem;font-weight:900;flex-shrink:0}

  /* SENDER PROFILE BAR */
  .sender-bar{display:flex;align-items:center;gap:12px;padding:12px 14px;
    background:rgba(11,53,40,.06);border:1.5px solid rgba(201,168,76,.2);
    border-radius:13px;margin-bottom:16px;cursor:pointer;transition:all .2s}
  .sender-bar:hover{background:rgba(11,53,40,.1)}
  .sender-avatar{width:40px;height:40px;border-radius:50%;
    background:linear-gradient(135deg,var(--g0),var(--g2));
    display:flex;align-items:center;justify-content:center;
    font-size:1.2rem;flex-shrink:0}
  .sender-info{flex:1}
  .sender-name{font-weight:800;color:var(--txt);font-size:.92rem}
  .sender-num{font-size:.73rem;color:var(--muted);margin-top:1px}
  .sender-edit{font-size:.7rem;color:var(--gold);font-weight:700;
    background:none;border:1px solid rgba(201,168,76,.35);border-radius:7px;
    padding:4px 9px;cursor:pointer;transition:all .2s;white-space:nowrap}
  .sender-edit:hover{background:rgba(201,168,76,.1)}

  /* FORM HELPERS */
  .lbl{font-size:.67rem;font-weight:900;letter-spacing:2px;
    text-transform:uppercase;color:var(--muted);margin-bottom:10px;display:block}
  .divdr{display:flex;align-items:center;gap:9px;margin:15px 0;color:rgba(201,168,76,.5);font-size:.9rem}
  .divdr::before,.divdr::after{content:'';flex:1;height:1px;
    background:linear-gradient(to right,transparent,rgba(201,168,76,.3),transparent)}
  .fg{margin-bottom:11px}
  .fg label{display:block;font-size:.67rem;font-weight:900;letter-spacing:1px;
    text-transform:uppercase;color:var(--mid);margin-bottom:4px}
  .fg label span{font-weight:500;text-transform:none;letter-spacing:0;font-size:.65rem;color:var(--muted)}
  .fg input,.fg select,.fg textarea{width:100%;padding:10px 13px;
    border:1.5px solid rgba(11,53,40,.15);border-radius:11px;
    background:rgba(255,255,255,.9);font-family:'Nunito',sans-serif;
    font-size:.9rem;color:var(--txt);outline:none;resize:none;
    transition:border-color .2s,box-shadow .2s}
  .fg input:focus,.fg select:focus,.fg textarea:focus{
    border-color:var(--gold);box-shadow:0 0 0 3px rgba(201,168,76,.15)}
  .row2{display:grid;grid-template-columns:1fr 1fr;gap:11px}
  .err{color:#e74c3c;font-size:.68rem;margin-top:3px;display:block}

  /* PAYMENT METHOD */
  .pays{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}
  .py{padding:11px 5px;border-radius:12px;border:2px solid rgba(11,53,40,.12);
    cursor:pointer;transition:all .2s;text-align:center;background:rgba(255,255,255,.82);
    font-family:'Nunito',sans-serif;font-weight:800;font-size:.76rem;color:#444;
    display:flex;flex-direction:column;align-items:center;gap:4px}
  .py .ic{font-size:1.4rem;line-height:1}
  .py:hover:not(.on){transform:translateY(-2px);box-shadow:0 4px 14px rgba(0,0,0,.1)}
  .py.bkash.on{background:var(--bkash);color:#fff;border-color:var(--bkash);box-shadow:0 4px 16px rgba(226,19,110,.3)}
  .py.nagad.on{background:var(--nagad);color:#fff;border-color:var(--nagad);box-shadow:0 4px 16px rgba(247,148,29,.3)}
  .py.rocket.on{background:var(--rocket);color:#fff;border-color:var(--rocket);box-shadow:0 4px 16px rgba(139,47,201,.3)}

  /* PHONE INPUT */
  .ph-wrap{position:relative}
  .ph-pre{position:absolute;left:13px;top:50%;transform:translateY(-50%);
    font-weight:800;color:var(--muted);font-size:.86rem;pointer-events:none}
  .ph-wrap input{padding-left:44px}

  /* AMOUNTS */
  .amt-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:11px}
  .ab{padding:9px 3px;border:1.5px solid rgba(11,53,40,.14);border-radius:10px;
    background:rgba(255,255,255,.75);font-family:'Nunito',sans-serif;
    font-size:.75rem;font-weight:800;color:var(--txt);cursor:pointer;transition:all .2s;text-align:center}
  .ab:hover,.ab.on{background:var(--g0);color:var(--gold-lt);border-color:var(--g0);
    transform:translateY(-2px);box-shadow:0 4px 12px rgba(11,53,40,.28)}

  /* ── SEND PREVIEW BOX ── */
  .preview{border-radius:14px;padding:16px;margin:14px 0;
    border:2px solid transparent;background:rgba(255,255,255,.5)}
  .preview.bkash{border-color:rgba(226,19,110,.25);background:rgba(226,19,110,.04)}
  .preview.nagad{border-color:rgba(247,148,29,.3);background:rgba(247,148,29,.04)}
  .preview.rocket{border-color:rgba(139,47,201,.2);background:rgba(139,47,201,.04)}
  .preview-title{font-size:.67rem;font-weight:900;letter-spacing:1.5px;
    text-transform:uppercase;margin-bottom:12px}
  .preview-title.bkash{color:var(--bkash)}
  .preview-title.nagad{color:#c07a00}
  .preview-title.rocket{color:var(--rocket)}

  .transfer-flow{display:flex;align-items:center;gap:8px;margin-bottom:14px}
  .tf-box{flex:1;background:rgba(255,255,255,.85);border-radius:10px;padding:10px 11px;
    border:1px solid rgba(11,53,40,.1)}
  .tf-label{font-size:.62rem;font-weight:900;letter-spacing:1px;text-transform:uppercase;
    color:var(--muted);margin-bottom:3px}
  .tf-name{font-size:.88rem;font-weight:800;color:var(--txt)}
  .tf-num{font-size:.72rem;color:var(--muted);margin-top:2px}
  .tf-arrow{font-size:1.3rem;flex-shrink:0;color:var(--muted)}
  .tf-amount{background:var(--g0);color:var(--gold-lt);border-radius:10px;
    padding:9px 12px;text-align:center;font-weight:900;font-size:1rem;white-space:nowrap}

  .deep-btn{width:100%;padding:13px;border:none;border-radius:12px;
    cursor:pointer;font-family:'Nunito',sans-serif;font-weight:900;font-size:.9rem;
    color:#fff;display:flex;align-items:center;justify-content:center;gap:8px;
    transition:all .25s;letter-spacing:.3px}
  .deep-btn.bkash{background:var(--bkash);box-shadow:0 5px 18px rgba(226,19,110,.3)}
  .deep-btn.nagad{background:var(--nagad);box-shadow:0 5px 18px rgba(247,148,29,.3)}
  .deep-btn.rocket{background:var(--rocket);box-shadow:0 5px 18px rgba(139,47,201,.3)}
  .deep-btn:hover{filter:brightness(1.1);transform:translateY(-2px)}
  .deep-btn:active{transform:translateY(0)}
  .deep-hint{font-size:.68rem;color:var(--muted);text-align:center;margin-top:8px;line-height:1.55}

  /* RECORD BTN */
  .rec-btn{width:100%;padding:13px;border:none;border-radius:12px;
    background:linear-gradient(135deg,var(--g0),var(--g2));color:var(--gold-lt);
    font-family:'Nunito',sans-serif;font-size:.9rem;font-weight:900;cursor:pointer;
    transition:all .25s;box-shadow:0 5px 20px rgba(11,53,40,.32);
    display:flex;align-items:center;justify-content:center;gap:7px}
  .rec-btn:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(11,53,40,.4);filter:brightness(1.07)}
  .rec-btn:active{transform:translateY(0)}

  /* TABS */
  .tabs{display:flex;background:rgba(11,53,40,.07);border-radius:12px;
    padding:4px;margin-bottom:18px;gap:4px}
  .tab{flex:1;padding:8px 5px;border:none;border-radius:9px;
    font-family:'Nunito',sans-serif;font-size:.77rem;font-weight:800;
    cursor:pointer;transition:all .2s;color:var(--muted);background:transparent}
  .tab.on{background:var(--g0);color:var(--gold-lt);box-shadow:0 3px 12px rgba(11,53,40,.3)}

  /* HISTORY */
  .hh{display:flex;justify-content:space-between;align-items:center;margin-bottom:13px}
  .hh h2{font-family:'Amiri',serif;font-size:1.15rem;color:var(--txt)}
  .clr{font-size:.67rem;font-weight:800;letter-spacing:1px;text-transform:uppercase;
    color:var(--muted);background:none;border:1px solid rgba(11,53,40,.15);
    cursor:pointer;padding:5px 10px;border-radius:8px;transition:all .2s}
  .clr:hover{color:#e74c3c;border-color:#e74c3c;background:rgba(231,76,60,.06)}
  .hl{display:flex;flex-direction:column;gap:8px}
  .hi{border:1px solid rgba(11,53,40,.1);border-radius:13px;padding:13px 14px;
    background:rgba(255,255,255,.6);transition:background .18s}
  .hi:hover{background:rgba(255,255,255,.9)}
  .hi-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:5px}
  .hi-name{font-weight:800;color:var(--txt);font-size:.9rem}
  .hi-rel{font-size:.73rem;color:var(--muted);font-weight:600}
  .hi-amt{font-size:1.05rem;font-weight:900;color:var(--g0)}
  .hi-bottom{display:flex;justify-content:space-between;align-items:center}
  .hi-meta{font-size:.69rem;color:var(--muted);display:flex;gap:5px;align-items:center;flex-wrap:wrap}
  .bdg{display:inline-flex;align-items:center;gap:3px;padding:2px 7px;
    border-radius:20px;font-size:.65rem;font-weight:900}
  .bdg-bkash{background:rgba(226,19,110,.09);color:var(--bkash)}
  .bdg-nagad{background:rgba(247,148,29,.11);color:#b56800}
  .bdg-rocket{background:rgba(139,47,201,.09);color:var(--rocket)}
  .hi-phone{font-size:.69rem;color:var(--muted);font-weight:700}

  /* STATS */
  .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:13px}
  .sb{background:rgba(11,53,40,.06);border-radius:11px;padding:11px 6px;text-align:center}
  .sv{font-size:1.2rem;font-weight:900;color:var(--g0)}
  .sl{font-size:.61rem;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--muted);margin-top:2px}
  .tot{background:linear-gradient(135deg,var(--g0),var(--g2));border-radius:13px;
    padding:15px 18px;display:flex;justify-content:space-between;align-items:center;margin-top:11px}
  .tot .tl{font-size:.74rem;font-weight:900;letter-spacing:1.5px;text-transform:uppercase;color:var(--gold-lt)}
  .tot .tv{font-size:1.65rem;font-weight:900;color:var(--gold-lt)}

  /* EMPTY */
  .empty{text-align:center;padding:32px 0;color:var(--muted)}
  .empty-ic{font-size:2.5rem;margin-bottom:10px;opacity:.4}

  /* SETUP MODAL */
  .ov{position:fixed;inset:0;background:rgba(0,0,0,.65);
    display:flex;align-items:center;justify-content:center;z-index:300;padding:18px;
    animation:fi .22s ease}
  @keyframes fi{from{opacity:0}to{opacity:1}}
  .mo{background:var(--cream);border-radius:22px;padding:28px 22px;
    max-width:380px;width:100%;box-shadow:0 30px 80px rgba(0,0,0,.5);
    animation:pi .36s cubic-bezier(.175,.885,.32,1.275) both}
  @keyframes pi{from{transform:scale(.72);opacity:0}to{transform:scale(1);opacity:1}}
  .mo h2{font-family:'Amiri',serif;font-size:1.45rem;color:var(--txt);
    margin-bottom:4px;text-align:center}
  .mo .mo-sub{font-size:.78rem;color:var(--muted);text-align:center;margin-bottom:18px}
  .mo-save{width:100%;padding:13px;margin-top:6px;border:none;border-radius:12px;
    background:var(--g0);color:var(--gold-lt);font-family:'Nunito',sans-serif;
    font-weight:900;font-size:.95rem;cursor:pointer;transition:all .2s}
  .mo-save:hover{background:var(--g1)}

  /* SUCCESS TOAST */
  .toast{position:fixed;bottom:28px;left:50%;transform:translateX(-50%);
    background:var(--g0);color:var(--gold-lt);border:1.5px solid rgba(201,168,76,.35);
    border-radius:50px;padding:11px 22px;font-weight:800;font-size:.85rem;
    box-shadow:0 8px 32px rgba(0,0,0,.4);z-index:500;white-space:nowrap;
    animation:toastIn .3s ease both}
  @keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(20px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}

  /* CONFETTI */
  .cf{position:fixed;width:8px;height:8px;pointer-events:none;z-index:400;
    border-radius:2px;animation:cfl 2.5s ease-in forwards}
  @keyframes cfl{0%{transform:translateY(-50px) rotate(0deg);opacity:1}
    100%{transform:translateY(105vh) rotate(800deg);opacity:0}}

  .footer{margin-top:32px;text-align:center;color:rgba(254,249,238,.22);
    font-size:.68rem;letter-spacing:1px}
`;

/* ═══════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════ */
const RELATIONS = ["অন্যান্য","দাদা","নানা","বাবা","মা","চাচা","মামা","ফুফু","খালা","ভাই","বোন","বন্ধু"];
const AMOUNTS   = [50, 100, 200, 500, 1000];

const PAYS = {
  bkash:  { label:"bKash",  icon:"💳", color:"#E2136E",
    deepLink:(to,amt)=>`bkash://pay?phone=${to}&amount=${amt}`,
    hint:"📱 বাটন চাপলে bKash app খুলবে — নম্বর ও টাকা ready থাকবে।" },
  nagad:  { label:"Nagad",  icon:"📱", color:"#F7941D",
    deepLink:(to,amt)=>`nagad://send?mobile=${to}&amount=${amt}`,
    hint:"📱 বাটন চাপলে Nagad app খুলবে — নম্বর ও টাকা ready থাকবে।" },
  rocket: { label:"Rocket", icon:"🚀", color:"#8B2FC9",
    deepLink:(to,amt)=>`rocket://pay?number=${to}&amount=${amt}`,
    hint:"📱 বাটন চাপলে Rocket app খুলবে — নম্বর ও টাকা ready থাকবে।" },
};

/* ═══════════════════════════════════════════════
   SMALL COMPONENTS
═══════════════════════════════════════════════ */
function Stars() {
  const arr = Array.from({length:50},(_,i)=>({
    id:i,left:Math.random()*100,top:Math.random()*100,
    sz:1.4+Math.random()*2.3,d:`${2.5+Math.random()*4}s`,dl:`${Math.random()*5}s`,
  }));
  return (
    <div className="bg">
      <div className="bg-dots"/>
      {arr.map(s=>(
        <div key={s.id} className="star" style={{
          left:`${s.left}%`,top:`${s.top}%`,
          width:s.sz,height:s.sz,"--d":s.d,"--dl":s.dl
        }}/>
      ))}
    </div>
  );
}

function Confetti({on}) {
  if(!on) return null;
  const C=["#C9A84C","#40916C","#F0CC6E","#fff","#E2136E","#F7941D"];
  return Array.from({length:32},(_,i)=>(
    <div key={i} className="cf" style={{
      left:`${Math.random()*100}%`,background:C[i%C.length],
      animationDelay:`${Math.random()*.8}s`
    }}/>
  ));
}

function Badge({method}) {
  const m = PAYS[method];
  return <span className={`bdg bdg-${method}`}>{m?.icon} {m?.label}</span>;
}

/* ═══════════════════════════════════════════════
   SENDER SETUP MODAL
═══════════════════════════════════════════════ */
function SenderModal({initial, onSave}) {
  const [sName, setSName] = useState(initial?.name||"");
  const [sPay,  setSPay]  = useState(initial?.pay||"bkash");
  const [sPhone,setSPhone] = useState(initial?.phone||"");
  const [errs,  setErrs]  = useState({});

  const save = () => {
    const e={};
    if(!sName.trim())                            e.name ="নাম দিন";
    if(sPhone.replace(/\D/g,"").length < 10)     e.phone="সঠিক নম্বর দিন";
    setErrs(e);
    if(Object.keys(e).length) return;
    onSave({name:sName.trim(), pay:sPay, phone:sPhone.replace(/\D/g,"")});
  };

  return (
    <div className="ov">
      <div className="mo">
        <h2>আপনার তথ্য সেট করুন</h2>
        <p className="mo-sub">একবার সেট করলেই হবে — আপনি কে, আপনার পেমেন্ট নম্বর কোনটা।</p>

        <div className="fg">
          <label>আপনার নাম *</label>
          <input type="text" placeholder="যেমন: জোনায়েত নূর"
            value={sName} onChange={e=>setSName(e.target.value)}
            style={errs.name?{borderColor:"#e74c3c"}:{}}/>
          {errs.name&&<span className="err">⚠ {errs.name}</span>}
        </div>

        <div className="fg">
          <label>আপনার পেমেন্ট পদ্ধতি</label>
          <div className="pays">
            {Object.entries(PAYS).map(([id,m])=>(
              <button key={id} className={`py ${id} ${sPay===id?"on":""}`}
                onClick={()=>setSPay(id)}>
                <span className="ic">{m.icon}</span>{m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="fg">
          <label>আপনার {PAYS[sPay].label} নম্বর *</label>
          <div className="ph-wrap">
            <span className="ph-pre">+88</span>
            <input type="tel" placeholder="01XXXXXXXXX"
              value={sPhone} onChange={e=>setSPhone(e.target.value)}
              style={errs.phone?{borderColor:"#e74c3c"}:{}}/>
          </div>
          {errs.phone&&<span className="err">⚠ {errs.phone}</span>}
        </div>

        <button className="mo-save" onClick={save}>✓ সেভ করুন</button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════════ */
export default function EidSalami() {
  // Sender state
  const [sender,     setSender]    = useState(null);       // {name, pay, phone}
  const [showSetup,  setShowSetup] = useState(true);

  // Send form
  const [tab,        setTab]       = useState("send");
  const [rName,      setRName]     = useState("");
  const [rRelation,  setRRelation] = useState("অন্যান্য");
  const [rPhone,     setRPhone]    = useState("");
  const [rPay,       setRPay]      = useState("bkash");
  const [amount,     setAmount]    = useState("");
  const [note,       setNote]      = useState("");
  const [errors,     setErrors]    = useState({});

  // History & feedback
  const [history,    setHistory]   = useState([]);
  const [confetti,   setConfetti]  = useState(false);
  const [toast,      setToast]     = useState("");

  const total   = history.reduce((s,h)=>s+h.amount,0);
  const payMeta = PAYS[rPay];
  const rPhoneClean = rPhone.replace(/\D/g,"");
  const canPreview  = rPhoneClean.length >= 10 && Number(amount) > 0 && sender;

  /* ─── save sender ─── */
  const handleSenderSave = (data) => {
    setSender(data);
    setRPay(data.pay);   // default receiver method = sender method
    setShowSetup(false);
  };

  /* ─── validate send ─── */
  const validate = () => {
    const e={};
    if(!rName.trim())             e.rName ="নাম লিখুন";
    if(rPhoneClean.length < 10)   e.rPhone="সঠিক নম্বর দিন";
    if(!amount||Number(amount)<=0) e.amount="পরিমাণ দিন";
    setErrors(e);
    return !Object.keys(e).length;
  };

  /* ─── record salami ─── */
  const handleRecord = () => {
    if(!validate()) return;
    const entry = {
      id:Date.now(), rName:rName.trim(), rRelation,
      rPhone:rPhoneClean, pay:rPay, amount:Number(amount), note:note.trim(),
      senderName:sender.name,
      time:new Date().toLocaleTimeString("bn-BD",{hour:"2-digit",minute:"2-digit"}),
    };
    setHistory(prev=>[entry,...prev]);
    setConfetti(true);
    setTimeout(()=>setConfetti(false),2600);
    showToast("✓ সালামি রেকর্ড হয়েছে!");
    setRName(""); setRPhone(""); setAmount(""); setNote(""); setErrors({});
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(()=>setToast(""),2800);
  };

  /* ─── deep link ─── */
  const openApp = () => {
    const url = payMeta.deepLink(`0${rPhoneClean.slice(-10)}`, amount);
    window.location.href = url;
  };

  const maxAmt = history.length ? Math.max(...history.map(h=>h.amount)) : 0;

  return (
    <>
      <style>{css}</style>
      <Stars/>
      <Confetti on={confetti}/>
      {toast && <div className="toast">{toast}</div>}

      {/* SENDER SETUP MODAL */}
      {showSetup && (
        <SenderModal initial={sender} onSave={handleSenderSave}/>
      )}

      <div className="page-wrap">
      <div className="page">

        {/* HEADER */}
        <div className="hdr">
          <span className="moon">🌙⭐</span>
          <h1>ঈদ সালামি ট্র্যাকার</h1>
          <p className="sub">Eid Mubarak · ঈদ মোবারক · عيد مبارك</p>
        </div>

        {/* STEP 1 — SENDER PROFILE BAR */}
        {sender && (
          <div className="card" style={{padding:"16px 18px"}}>
            <div style={{fontSize:".62rem",fontWeight:900,letterSpacing:"2px",
              textTransform:"uppercase",color:"var(--muted)",marginBottom:"8px"}}>
              আপনি (প্রেরক)
            </div>
            <div className="sender-bar" onClick={()=>setShowSetup(true)}>
              <div className="sender-avatar">👤</div>
              <div className="sender-info">
                <div className="sender-name">{sender.name}</div>
                <div className="sender-num">
                  {PAYS[sender.pay].icon} {PAYS[sender.pay].label} · +880{sender.phone.slice(-10)}
                </div>
              </div>
              <button className="sender-edit" onClick={e=>{e.stopPropagation();setShowSetup(true)}}>
                ✏️ পরিবর্তন
              </button>
            </div>
          </div>
        )}

        {/* MAIN CARD */}
        {sender && (
          <div className="card">

            {/* TABS */}
            <div className="tabs">
              <button className={`tab ${tab==="send"?"on":""}`} onClick={()=>setTab("send")}>
                🎁 সালামি পাঠাও
              </button>
              <button className={`tab ${tab==="history"?"on":""}`} onClick={()=>setTab("history")}>
                📋 তালিকা {history.length>0&&`(${history.length})`}
              </button>
            </div>

            {/* ════ SEND TAB ════ */}
            {tab==="send" && <>

              {/* Step badge */}
              <div className="step-badge">
                <span className="step-num">2</span> যাকে সালামি দেবেন
              </div>

              {/* Receiver info */}
              <div className="row2">
                <div className="fg">
                  <label>নাম *</label>
                  <input type="text" placeholder="যেমন: বড় ভাই,বোন"
                    value={rName} onChange={e=>setRName(e.target.value)}
                    style={errors.rName?{borderColor:"#e74c3c"}:{}}/>
                  {errors.rName&&<span className="err">⚠ {errors.rName}</span>}
                </div>
                <div className="fg">
                  <label>সম্পর্ক</label>
                  <select value={rRelation} onChange={e=>setRRelation(e.target.value)}>
                    {RELATIONS.map(r=><option key={r}>{r}</option>)}
                  </select>
                </div>
              </div>

              {/* Receiver payment method */}
              <div className="divdr">✦</div>
              <span className="lbl">প্রাপকের পেমেন্ট পদ্ধতি</span>
              <div className="pays">
                {Object.entries(PAYS).map(([id,m])=>(
                  <button key={id} className={`py ${id} ${rPay===id?"on":""}`}
                    onClick={()=>setRPay(id)}>
                    <span className="ic">{m.icon}</span>{m.label}
                  </button>
                ))}
              </div>

              {/* Receiver phone */}
              <div className="fg">
                <label>
                  {payMeta.label} নম্বর *{" "}
                  <span>(প্রাপকের — যাকে পাঠাবেন)</span>
                </label>
                <div className="ph-wrap">
                  <span className="ph-pre">+88</span>
                  <input type="tel" placeholder="01XXXXXXXXX"
                    value={rPhone} onChange={e=>setRPhone(e.target.value)}
                    style={errors.rPhone?{borderColor:"#e74c3c"}:{}}/>
                </div>
                {errors.rPhone&&<span className="err">⚠ {errors.rPhone}</span>}
              </div>

              {/* Amount */}
              <div className="divdr">✦</div>
              <span className="lbl">সালামির পরিমাণ (৳)</span>
              <div className="amt-grid">
                {AMOUNTS.map(q=>(
                  <button key={q} className={`ab ${Number(amount)===q?"on":""}`}
                    onClick={()=>setAmount(String(q))}>৳{q}</button>
                ))}
              </div>
              <div className="fg">
                <label>কাস্টম পরিমাণ</label>
                <input type="number" placeholder="নিজে লিখুন..." min="1"
                  value={amount} onChange={e=>setAmount(e.target.value)}
                  style={errors.amount?{borderColor:"#e74c3c"}:{}}/>
                {errors.amount&&<span className="err">⚠ {errors.amount}</span>}
              </div>

              {/* Note */}
              <div className="fg">
                <label>বার্তা <span>(ঐচ্ছিক)</span></label>
                <textarea rows={2} placeholder="ঈদ মোবারক! আল্লাহ তোমাকে ভালো রাখুক..."
                  value={note} onChange={e=>setNote(e.target.value)}/>
              </div>

              {/* ── LIVE TRANSFER PREVIEW ── */}
              {canPreview && (
                <div className={`preview ${rPay}`}>
                  <div className={`preview-title ${rPay}`}>
                    {payMeta.icon} {payMeta.label} ট্রান্সফার প্রিভিউ
                  </div>

                  {/* From → To flow */}
                  <div className="transfer-flow">
                    <div className="tf-box">
                      <div className="tf-label">প্রেরক</div>
                      <div className="tf-name">{sender.name}</div>
                      <div className="tf-num">0{sender.phone.slice(-10)}</div>
                    </div>
                    <div className="tf-arrow">→</div>
                    <div className="tf-amount">৳{Number(amount).toLocaleString()}</div>
                    <div className="tf-arrow">→</div>
                    <div className="tf-box">
                      <div className="tf-label">প্রাপক</div>
                      <div className="tf-name">{rName||"..."}</div>
                      <div className="tf-num">0{rPhoneClean.slice(-10)}</div>
                    </div>
                  </div>

                  {/* Deep link button */}
                  <button className={`deep-btn ${rPay}`} onClick={openApp}>
                    {payMeta.icon} {payMeta.label} App খুলুন — পাঠান ৳{Number(amount).toLocaleString()}
                  </button>
                  <div className="deep-hint">{payMeta.hint}</div>
                </div>
              )}

              {/* Record button */}
              <button className="rec-btn" onClick={handleRecord}>
                ✓ সালামি রেকর্ড করো
              </button>
            </>}

            {/* ════ HISTORY TAB ════ */}
            {tab==="history" && <>
              {!history.length ? (
                <div className="empty">
                  <div className="empty-ic">🌙</div>
                  <p>এখনো কাউকে সালামি দেওয়া হয়নি।</p>
                </div>
              ) : <>
                <div className="hh">
                  <h2>সালামি তালিকা</h2>
                  <button className="clr" onClick={()=>setHistory([])}>সব মুছুন</button>
                </div>
                <div className="hl">
                  {history.map(h=>(
                    <div key={h.id} className="hi">
                      <div className="hi-top">
                        <div>
                          <div className="hi-name">
                            {h.rName}{" "}
                            <span className="hi-rel">({h.rRelation})</span>
                          </div>
                        </div>
                        <div className="hi-amt">৳{h.amount.toLocaleString()}</div>
                      </div>
                      <div className="hi-bottom">
                        <div className="hi-meta">
                          <Badge method={h.pay}/>
                          · {h.time}
                          {h.note&&<span>· {h.note}</span>}
                        </div>
                        <div className="hi-phone">+88{h.rPhone}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="stats">
                  <div className="sb">
                    <div className="sv">{history.length}</div>
                    <div className="sl">মোট জন</div>
                  </div>
                  <div className="sb">
                    <div className="sv">{history.filter(h=>h.pay==="bkash").length}</div>
                    <div className="sl">bKash</div>
                  </div>
                  <div className="sb">
                    <div className="sv">৳{maxAmt.toLocaleString()}</div>
                    <div className="sl">সর্বোচ্চ</div>
                  </div>
                </div>
                <div className="tot">
                  <span className="tl">মোট সালামি</span>
                  <span className="tv">৳{total.toLocaleString()}</span>
                </div>
              </>}
            </>}

          </div>
        )}

        <div className="footer">© ঈদ সালামি ট্র্যাকার-২০২৬</div>
      </div>
      </div>
    </>
  );
}

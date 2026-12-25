import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Check, House, QrCode, X } from 'lucide-react';
import './PaymentPage.css';
const states = 'Andaman and Nicobar Islands|Andhra Pradesh|Arunachal Pradesh|Assam|Bihar|Chandigarh|Chhattisgarh|Dadra and Nagar Haveli and Daman and Diu|Delhi|Goa|Gujarat|Haryana|Himachal Pradesh|Jammu and Kashmir|Jharkhand|Karnataka|Kerala|Ladakh|Lakshadweep|Madhya Pradesh|Maharashtra|Manipur|Meghalaya|Mizoram|Nagaland|Odisha|Puducherry|Punjab|Rajasthan|Sikkim|Tamil Nadu|Telangana|Tripura|Uttar Pradesh|Uttarakhand|West Bengal'.split('|');
const banks = [['State Bank of India','SBIN'],['HDFC Bank','HDFC'],['ICICI Bank','ICIC'],['Axis Bank','UTIB'],['Bank of Baroda','BARB'],['Canara Bank','CNRB'],['Punjab National Bank','PUNB'],['Union Bank of India','UBIN'],['Kotak Mahindra Bank','KKBK'],['Yes Bank','YESB'],['UCO Bank','UCBA'],['Indian Bank','IDIB'],['IDBI Bank','IBKL'],['Federal Bank','FDRL']];
const logoFiles = import.meta.glob('./payment-assets/*.png', { eager: true, import: 'default' });
const Logo = ({code, name}) => { const src = logoFiles[`./payment-assets/${code}.png`]; return src ? <img className="nbpay-bank-logo" src={src} alt={name + ' logo'}/> : null; };
const money = n => n.toLocaleString('en-IN',{style:'currency',currency:'INR',minimumFractionDigits:2});
// Test-only card form. No card values are sent to the application server.
const TEST_CARDS = ['4100280000001007','5500670000001002','6527658900001005','36082800091007','340256000401007','5555555555554444','5105105105105100','5104060000000008','4012888888881881','5555510000081006','5180287200091001','4100280000090000','5305620000060000','4100280000080001','5305620000050001','4100280000070002','5305620000040002','4100280000060003','5305620000030003','4100280000050004','5305620000020004','4100280000040005','5305620000010005','4100280000030006','5305620000000006','4100280000010008','5305620000080008','4100280000020007','5305620000090007','4100280000000009','5305620000070009'];
let customSdk;
function loadCustomSdk() {
  if (!customSdk) customSdk = new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='https://checkout.razorpay.com/v1/razorpay.js';
    script.onload=()=>resolve(window.Razorpay);
    script.onerror=()=>{customSdk=null; script.remove(); reject(new Error('Unable to load Custom Checkout'));};
    document.head.appendChild(script);
  });
  return customSdk;
}
async function paymentPost(api,path,body) {
  const response=await fetch(`${api}/${path}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const result=await response.json();
  if(!response.ok || !result.success) throw new Error(result.message || 'Payment request failed');
  return result;
}
function TestCardForm({plan,user,paymentApi,state,onPay,loading}) {
  const [number,setNumber]=useState(''), [expiry,setExpiry]=useState(''), [cvv,setCvv]=useState(''), [name,setName]=useState('');
  const [prepared,setPrepared]=useState(null), [busy,setBusy]=useState(false), [status,setStatus]=useState(''), [retry,setRetry]=useState(0);
  const [validation,setValidation]=useState(''), [showTestCards,setShowTestCards]=useState(false);
  const active=useRef(false), running=useRef(false);
  const userName=user?.name || user?.fullName || '', email=user?.email || '', phone=user?.phone || user?.mobile || user?.mobileNumber || '';
  useEffect(()=>{
    active.current=true; let cancelled=false;
    setPrepared(null);
    if(!userName || !email || !phone) return ()=>{active.current=false;};
    setStatus('Preparing test payment…');
    const planName=({freedom:'Freedom',relax:'Relax',moneyback:'MoneyBack','super-relax':'Super Relax'})[plan?.id];
    (async()=>{
      try {
        const SDK=await loadCustomSdk();
        if(cancelled)return;
        const {order,keyId}=await paymentPost(paymentApi,'create-order',{planName,userName,email,phone});
        if(!keyId?.startsWith('rzp_test_') || !order?.id) throw new Error('A valid Test Mode order is required.');
        if(!cancelled){setPrepared({SDK,order,keyId});setStatus('');}
      } catch(e){if(!cancelled)setStatus(e.message);}
    })();
    return ()=>{cancelled=true;active.current=false;};
  },[plan?.id,userName,email,phone,paymentApi,retry]);
  const digits=number.replace(/\D/g,'');
  const [mm,yy]=expiry.split('/');
  const now=new Date();
  const expiryValid=/^\d{2}\/\d{2}$/.test(expiry) && +mm>=1 && +mm<=12 && (2000+ +yy>now.getFullYear() || (2000+ +yy===now.getFullYear() && +mm>=now.getMonth()+1));
  function submit(e){
    e.preventDefault(); if(!prepared || running.current)return;
    if(!TEST_CARDS.includes(digits)){setValidation('Enter a supported dummy card number. See View test cards.');return;}
    if(!expiryValid){setValidation('Enter a valid future expiry date (MM/YY).');return;}
    if(!/^\d{3,4}$/.test(cvv)){setValidation('Enter a 3 or 4 digit dummy CVV.');return;}
    if(!name.trim()){setValidation('Enter the name on the card.');return;}
    setValidation('');
    running.current=true;setBusy(true);setStatus('Opening Razorpay test authentication…');
    const {SDK,order,keyId}=prepared; let handled=false;
    const finish=(message)=>{running.current=false;if(active.current){setBusy(false);setPrepared(null);setStatus(message);setCvv('');setNumber('');}};
    try {
      const checkout=new SDK({key:keyId,redirect:true});
      checkout.on('payment.success',async response=>{
        if(handled)return;handled=true;
        try {await paymentPost(paymentApi,'verify-payment',{razorpay_order_id:response.razorpay_order_id,razorpay_payment_id:response.razorpay_payment_id,razorpay_signature:response.razorpay_signature});finish(`Payment successful — verified. ID: ${response.razorpay_payment_id}`);}
        catch(e){finish(`Payment verification pending or unsuccessful. Check dashboard: ${response.razorpay_payment_id}`);}
      });
      checkout.on('payment.error',async response=>{
        if(handled)return;handled=true;
        const error=response?.error || {}; const reason=error.description || error.reason || 'Payment failed';
        let note='';
        try {await paymentPost(paymentApi,'payment-failed',{razorpay_order_id:order.id,reason,razorpay_payment_id:error.metadata?.payment_id});}catch(e){note=' Local failure record could not be saved.';}
        finish(`${/declin/i.test(reason+' '+(error.reason||''))?'Card declined':'Payment failed'}: ${reason}${note}`);
      });
      checkout.createPayment({amount:order.amount,currency:order.currency,order_id:order.id,method:'card',email:'test@example.com',contact:'9999999999',notes:{billingState:state || ''},card:{number:digits,name:name.trim(),expiry_month:mm,expiry_year:yy,cvv}});
      setCvv('');setNumber('');
    }catch(e){finish(e.message || 'Unable to start test payment');}
  }
  return <form className="nbpay-card-details" onSubmit={submit} autoComplete="off">
    <div className="nbpay-test-tools">
      <span>Test Mode · Dummy cards only</span>
      <button type="button" className="nbpay-test-link" aria-expanded={showTestCards} onClick={()=>setShowTestCards(v=>!v)}>View test cards</button>
      {showTestCards && <div className="nbpay-test-popover">
        <div className="nbpay-test-heading"><strong>Razorpay test cards</strong><button type="button" aria-label="Close test cards" onClick={()=>setShowTestCards(false)}><X size={17}/></button></div>
        <dl><dt>Visa</dt><dd>4100 2800 0000 1007</dd><dt>Mastercard</dt><dd>5555 5100 0008 1006</dd><dt>Card declined (select Failure)</dt><dd>4100 2800 0006 0003</dd></dl>
        <p>Use any valid future expiry date and dummy CVV.</p>
        <a href="https://razorpay.com/docs/payments/payments/test-card-details/" target="_blank" rel="noopener noreferrer">More test cards and error scenarios ↗</a>
      </div>}
    </div>
    <div className="nbpay-card-preview">
      <label>Card Number<input inputMode="numeric" value={number} maxLength={23} placeholder="Enter card number" disabled={busy} onChange={e=>{setValidation('');setNumber(e.target.value.replace(/\D/g,'').slice(0,19).replace(/(.{4})/g,'$1 ').trim());}}/></label>
      <div className="nbpay-card-fields"><label>Valid thru<input inputMode="numeric" placeholder="MM/YY" value={expiry} disabled={busy} onChange={e=>{const d=e.target.value.replace(/\D/g,'').slice(0,4);setExpiry(d.length>2?d.slice(0,2)+'/'+d.slice(2):d);}}/></label><label>CVV<input type="password" inputMode="numeric" maxLength={4} value={cvv} disabled={busy} onChange={e=>setCvv(e.target.value.replace(/\D/g,''))} placeholder="Enter CVV"/></label></div>
      <label>Name<input value={name} disabled={busy} onChange={e=>setName(e.target.value)} placeholder="Enter full name" maxLength={60}/></label>
    </div>
    {validation && <p className="nbpay-card-error" role="alert">{validation}</p>}
    {status && <p className="nbpay-card-security" role="status">{status}</p>}
    {(!userName || !email || !phone) ? <p className="nbpay-card-security">Return to plans and sign in with a complete profile before using the test card form.</p> : <button type="submit" className="nbpay-pay nbpay-card-pay" disabled={!prepared||busy||loading}>{busy?'Processing…':'Make Payment'}</button>}
    {!prepared && !busy && userName && email && phone && <button type="button" onClick={()=>setRetry(v=>v+1)}>Prepare another test payment</button>}
    {busy && <p className="nbpay-card-security">If you close the authentication window, return to plans and check the dashboard before retrying.</p>}
  </form>;
}
export default function PaymentPage({plan,loading,onBack,onPay,user,paymentApi}) {
 const [state,setState]=useState(''); const [method,setMethod]=useState(''); const [bank,setBank]=useState(''); const [showBanks,setShowBanks]=useState(false); const [search,setSearch]=useState('');
 const base=Number(plan?.price?.replaceAll(',','') || 0), gst=Math.round(base*18)/100;
 const chooseBank = code => {setBank(code);setMethod('netbanking');setShowBanks(false);};
 const pay=()=>onPay({state,method,bank});
 return <div className="nbpay"><header className="nbpay-header"><button onClick={onBack}><ArrowLeft size={20}/> Payments</button></header><div className="nbpay-wrap"><div className="nbpay-top"><div><span className="nbpay-logo">%</span> NOBROKER <strong>Secure Checkout</strong></div><select aria-label="Billing State" value={state} onChange={e=>setState(e.target.value)}><option value="">Billing State</option>{states.map(s=><option key={s}>{s}</option>)}</select></div>{!plan ? <section className="nbpay-panel">Please select a subscription plan again. <button onClick={onBack}>Back to plans</button></section> : <div className="nbpay-grid"><div><section className="nbpay-panel"><h3>Scan &amp; Pay <small><Logo code="bhim-upi" name="BHIM UPI"/></small></h3><button className="nbpay-upi" onClick={()=>setMethod('upi')}><span className="nbpay-qr"><QrCode size={64}/><span>View</span></span><span>Scan the QR Code using any UPI app on your device.<br/><span className="nbpay-apps">{[["paytm","Paytm"],["gpay","Google Pay"],["phonepe","PhonePe"],["freecharge","Freecharge"],["bhim","BHIM"]].map(([code,name])=><Logo key={code} code={code} name={name}/>)}</span></span></button>{method==='upi' && <p className="nbpay-note">Continue to Razorpay to display the payment QR code, where available.</p>}</section><section className="nbpay-panel"><h3>Credit &amp; Debit Card</h3><button className="nbpay-choice" aria-pressed={method==='card'} onClick={()=>setMethod('card')}><span className="nbpay-plus">+</span><span><b>Add New Cards</b><br/>Save &amp; pay via debit/credit cards</span><span className={`nbpay-card-tick ${method==='card'?'selected':''}`} aria-hidden="true">{method==='card' && <Check size={17} strokeWidth={3}/>}</span></button>{method==='card' && <TestCardForm plan={plan} user={user} paymentApi={paymentApi} state={state} onPay={onPay} loading={loading}/>}</section><section className="nbpay-panel"><h3>Net Banking <button className="nbpay-link" onClick={()=>{setSearch('');setShowBanks(true)}}>View All</button></h3><div className="nbpay-banks">{banks.slice(0,4).map(([name,code])=><button key={code} className={method==='netbanking'&&bank===code?'selected':''} onClick={()=>chooseBank(code)}><Logo code={code} name={name}/>{name}</button>)}</div>{method==='netbanking'&&<p className="nbpay-note">Selected: {banks.find(b=>b[1]===bank)?.[0]}</p>}</section></div><aside className="nbpay-panel nbpay-summary"><h3><House size={25}/> NoBroker Plan Payment</h3><p className="nbpay-plan-name">{plan.name}</p><h4>Price Details</h4><div>Total Amount <b>{money(base)}</b></div><div>GST <b>{money(gst)}</b></div><hr/><div className="nbpay-total">Amount Payable <b>{money(base+gst)}</b></div>{method!=='card' && <button className="nbpay-pay" disabled={!method||!state||loading} onClick={pay}>{loading?'Please wait…':!method?'Choose Payment Mode':!state?'Select Billing State':'Make Payment'}</button>}</aside></div>}</div>{showBanks&&<div className="nbpay-overlay" onClick={()=>setShowBanks(false)}><section className="nbpay-modal" role="dialog" aria-label="Select a bank" onClick={e=>e.stopPropagation()}><h3><button onClick={()=>setShowBanks(false)}><ArrowLeft size={20}/></button> Select a bank <button onClick={()=>setShowBanks(false)}><X size={18}/></button></h3><input placeholder="Search for bank" value={search} onChange={e=>setSearch(e.target.value)}/><div>{banks.filter(b=>b[0].toLowerCase().includes(search.toLowerCase())).map(([name,code])=><button className="nbpay-bankrow" key={code} onClick={()=>chooseBank(code)}><Logo code={code} name={name}/>{name}<input type="radio" readOnly checked={bank===code} tabIndex={-1}/></button>)}</div></section></div>}</div>;
}

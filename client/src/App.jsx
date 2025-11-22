import { useRef, useState } from 'react'
import './App.css'

function App() {
  const inpRef = useRef();
  const roleRef = useRef();
  const toneRef = useRef();
  const nameRef = useRef();
  const [body, setBody] = useState();

  async function handleEmailData() {
    const type = toneRef.current.value;
    const role = roleRef.current.value;
    const subject = inpRef.current.value;
    const name = nameRef.current.value;

    setBody("Loading...");
    const res = await fetch("http://localhost:5001/getemailbody", {
      method: 'POST',
      headers: {
        'Content-type': 'application/json'
      },
      body: JSON.stringify({ type, role, subject, name }),
      credentials: 'include'
    });
    const data = await res.json();
    console.log(data);
    if (!data.success) {
      setBody("unable to generate email body!");
      return;
    }
    setBody(data.emailBody);

  }

 return (
  <div className='app-container'>
  <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-100 
                  flex items-center justify-center p-4">
    
    <div className="bg-white/85 backdrop-blur-xl rounded-3xl shadow-2xl p-10 
                    border border-white/40 w-full max-w-md">
      
      <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-purple-600 to-pink-600 
                     bg-clip-text text-transparent mb-3">
        Magic Email Writer
      </h1>
      <p className="text-center text-gray-600 mb-8">Craft the perfect email in seconds</p>

      <div className="space-y-5">
        <input placeholder='enter name' ref={nameRef} className="input" />
        <input placeholder='Enter email subject...' ref={inpRef} className="input" />

        <select onChange={(e)=>{toneRef.current=e.target.value;}} className="input">
          <option value={""}>Select Tone</option>
          <option value={"Formal"}>Formal</option>
          <option value={"Friendly"}>Friendly</option>
          <option value={"Casual"}>Casual</option>
        </select>

        <select onChange={(e)=>{roleRef.current=e.target.value;}} className="input">
          <option value={""}>Select Your Role</option>
          <option value={"HR Manager"}>HR Manager</option>
          <option value={"College Undergrad"}>College Undergrad</option>
          <option value={"Software Developer"}>Software Developer</option>
        </select>

        <button onClick={handleEmailData} className="btn">
          Generate Email Body
        </button>

        <div className="result">
          {body && <pre className="whitespace-pre-wrap text-gray-800">{body}</pre>}
        </div>
      </div>
    </div>
  </div>
  </div>
)
}

export default App
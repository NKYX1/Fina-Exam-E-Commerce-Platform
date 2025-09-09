import { useState } from 'react'
import { useStore } from '../context/StoreContext.jsx'

export default function Profile(){
  const { profile, updateProfile } = useStore()
  const [form, setForm] = useState(profile)
  const [saved, setSaved] = useState(false)

  const save = (e) => {
    e.preventDefault()
    updateProfile(form)
    setSaved(true)
    setTimeout(()=>setSaved(false), 1500)
  }

  return (
    <div className="card">
      <h2 style={{marginTop:0}}>Your Profile</h2>
      <form onSubmit={save} className="two-col">
        {['name','email','address','city','country','zip'].map(key=> (
          <div className="field" key={key}>
            <label className="label" style={{textTransform:'capitalize'}}>{key}</label>
            <input className="input" value={form[key]||''} onChange={e=>setForm(s=>({...s, [key]: e.target.value}))}/>
          </div>
        ))}
        <div style={{gridColumn:'1/-1', display:'flex', justifyContent:'flex-end', gap:10}}>
          {saved && <span className="pill" role="status">Saved</span>}
          <button className="btn primary" type="submit">Save Changes</button>
        </div>
      </form>
    </div>
  )
}

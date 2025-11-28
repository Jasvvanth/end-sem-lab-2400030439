import React, { useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'

export default function Profile(){
  const [bio, setBio] = useState('I like building UI components.')

  return (
    <div>
      <h3>Profile — Another page showing components</h3>

      <div className="row" style={{marginTop:12}}>
        <Card title="About me" style={{flex:1}}>
          <p style={{marginTop:0, marginBottom:8, color:'#444'}}>{bio}</p>
          <Input value={bio} onChange={e=>setBio(e.target.value)} />
        </Card>

        <Card title="Profile actions" bg="#faf9ff" style={{minWidth:260}}>
          <div style={{display:'flex',flexDirection:'column',gap:10}}>
            <Button bg="#6f42c1">Save</Button>
            <Button variant="outline" bg="#6f42c1">Cancel</Button>
            <Button bg="#ffb86b" size="sm">Send message</Button>
          </div>
        </Card>
      </div>

      <div style={{marginTop:18}}>
        <Button size="sm" variant="outline" bg="#1a73e8" onClick={()=> window.history.back()}>
          ← Go back
        </Button>
      </div>
    </div>
  )
}

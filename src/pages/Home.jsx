import React, { useState } from 'react'
import Button from '../components/Button'
import Input from '../components/Input'
import Card from '../components/Card'
import { Link } from 'react-router-dom'

export default function Home(){
  const [name,setName] = useState('')

  return (
    <div>
      <h3>Home — Demo usage</h3>

      <div className="row" style={{marginTop:12}}>
        <Card title="Signup widget" style={{flex:1, minWidth:320}}>
          <div style={{display:'grid',gap:8}}>
            <Input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" />
            <Button onClick={()=> alert('Hello, ' + (name || 'friend'))} bg="#0f6fff" size="md">
              Greet me
            </Button>
            <Button variant="outline" bg="#0f6fff" onClick={()=> setName('')}>
              Clear
            </Button>
          </div>
        </Card>

        <Card title="Colorful actions" style={{minWidth:260}}>
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
            <Button bg="#1abc9c">Confirm</Button>
            <Button bg="#e74c3c">Delete</Button>
            <Button variant="outline" bg="#e67e22">More</Button>
          </div>
        </Card>
      </div>

      <div style={{marginTop:24}}>
        <Link to="/profile">Go to Profile page →</Link>
      </div>
    </div>
  )
}

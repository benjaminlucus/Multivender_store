import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Textarea } from '@/components/ui/textarea'
import React from 'react'

const Home = () => {
  return (
    <div className=''>Home
    <Button variant='elevated'>Hello worl</Button>
    <Input placeholder='Enter text here' />
    <Progress value={10}/>
    <Textarea placeholder='Enter more text here' />
    </div>
  )
}

export default Home
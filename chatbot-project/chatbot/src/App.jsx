import React, { useEffect } from 'react'
import { useState } from 'react'
import ChatInput from './components/ChatInput.jsx'
import ChatMessages from './components/ChatMessages.jsx'
import './App.css'
import { Chatbot } from 'supersimpledev';



   function App(){
   const [chatMessages,setChatMessages]=useState(JSON.parse(localStorage.getItem('messages')) || 
   [
        {
            message:'hello chatbot',
            sender:'user',
            id:'id1',
            time: 1736127288920
        },
        {
            message:'Hello! How can I help you?',
            sender:'robot',
            id:'id2',
            time: 1736127288921
        },
        {
            message:'can you get me todays date?',
            sender:'user',
            id:'id3',
            time: 1736127288922
        },
        {
            message:'Today is September 21',
            sender:'robot',
            id:'id4',
            time: 1736127288923
        }
    ])++


    useEffect(()=>{
      Chatbot.addResponses({
          'goodbye': 'Goodbye. Have a great day!',
      'give me a unique id': function() {
        return `Sure! Here's a unique ID: ${crypto.randomUUID()}`;
      }
      })
    },[])

    useEffect(()=>{
     localStorage.setItem('messages',JSON.stringify(chatMessages));
    },[chatMessages])



    return(
        <>
        <ChatInput 
            chatMessages={chatMessages}
            setChatMessages={setChatMessages}
        />
        
        <ChatMessages
            chatMessages={chatMessages}
        />

        </>
    )
   }

   export default App;
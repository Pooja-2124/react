import React from 'react'
import { useState } from 'react'
import { Chatbot } from 'supersimpledev';
import LoadingSpinner from '../assets/loading-spinner.gif'
import dayjs from 'dayjs'
import './ChatInput.css'


function ChatInput({ chatMessages, setChatMessages }){
            const [inputText,setInputText]=useState('');

             function saveInputText(e){
                setInputText(e.target.value)
            }

           async function sendMessage(){
                const newChatMessages = [
                    ...chatMessages,
                    {
                        message: inputText,
                        sender: 'user',
                        id: crypto.randomUUID(),
                        time: dayjs().valueOf()
                    },
                ];

                setInputText('');
                setChatMessages(newChatMessages);

                setChatMessages([

                
                        ...newChatMessages,
                        {
                        message: <img src={LoadingSpinner} className="loading-spinner" alt="Loading..." />,
                        sender: 'robot',
                        id: crypto.randomUUID(),
                        time: dayjs().valueOf()
                        }
                    ]);
                 const response =await Chatbot.getResponseAsync(inputText);
                    setChatMessages([
                        ...newChatMessages,
                        {
                        message: response,
                        sender: 'robot',
                        id: crypto.randomUUID(),
                        time: dayjs().valueOf()
                        }
                    ]);

                    setInputText('');
            }

            function handleKeyDown(e){
                if(e.key === 'Enter'){
                    sendMessage();
                }
                else if(e.key === 'Escape'){
                    setInputText('');
                }
            }

                function clearMessages(){
      // localStorage.removeItem('messages');
      setChatMessages([]);
    }
            return(
             <div className="chat-input-container">

                <input type="text"
                placeholder="Send a message to Chatbot" 
                size='30' 
                onChange={saveInputText}
                value={inputText}
                className="chat-input"
                onKeyDown={handleKeyDown}  
                />
                <button
                onClick={sendMessage}
                onKeyDown={handleKeyDown}
                className="send-button"
                >Send</button>

                <button 
                onClick={clearMessages}
                className="clear-button"
                >
                
                Clear
                </button>
               </div>
            )
        }

        export default ChatInput;
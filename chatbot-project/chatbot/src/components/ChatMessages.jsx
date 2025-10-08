 import React from 'react'
import ChatMessage from './ChatMessage.jsx'
import './ChatMessages.css'

 function useAutoScroll(chatMessages){
      const chatMessagesRef = React.useRef(null);
      React.useEffect(()=>{
        const containerElem = chatMessagesRef.current;
        if(containerElem){
            containerElem.scrollTop = containerElem.scrollHeight;
        }

      },[chatMessages])
      return chatMessagesRef;
  }
 
    
    function ChatMessages({ chatMessages }) {
      if(!chatMessages || chatMessages.length === 0) {
        return <div className="chat-message-welcome">Welcome to the chatbot project! Send a message using the textbox below</div>;
      }
      const chatMessagesRef = useAutoScroll(chatMessages);
        return (
          <div className="chat-messages-container" ref={chatMessagesRef}>
            {chatMessages.map((chatMessage) => {
              return (
                <ChatMessage
                  message={chatMessage.message}
                  sender={chatMessage.sender}
                    time={chatMessage.time}
                  key={chatMessage.id}
                />
              );
             })}
          </div>
        );
      }

        export default ChatMessages;
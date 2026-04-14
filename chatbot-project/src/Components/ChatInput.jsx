import { useState } from 'react'
import{ Chatbot } from 'supersimpledev'
import './ChatInput.css';

export function ChatInput({chatMessages, setChatMessages}) {
        const [inputText, setInputText] = useState(''); //the initial value of the input text

        function saveInputText(event){
          setInputText(event.target.value);
        }

        function sendMessage() {      // Handle sending the message

          const newChatMessages = [
            ...chatMessages,
            {
              message: inputText,
              sender: 'User',
              id: crypto.randomUUID()
            }
          ];

          setChatMessages(newChatMessages);

          const response = Chatbot.getResponse(inputText);
          setChatMessages([
            ...newChatMessages,
            {
              message: response,
              sender: 'Chatbot',
              id: crypto.randomUUID()
            }
          ]);

          setInputText(''); // Clear the input field after sending the message
        
        }
        return (
          <div className="chat-input-container">
            <input 
              placeholder="Send a message..." 
              size="30"
              onChange={saveInputText}
              value={inputText} // Set the value of the input field to the current state of inputText
              className="chat-input"
            />
            <button 
              onClick={sendMessage}
              className ="send-button"
            >Send</button>
          </div>

        );
      }
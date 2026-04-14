import { useState } from 'react'
import { ChatInput } from './Components/ChatInput';
import ChatMessages from './Components/ChatMessages';
import './App.css';
 
function App() {
         const [chatMessages, setChatMessages] = useState(
          [{
            message: 'hello chatbot',
            sender: 'User',
            id: 'id1'
          },
          {
            message: 'Hello! How can I help you?',
            sender: 'Chatbot',
            id: 'id2'
          },
          {
            message: 'can you get todays date?',
            sender: 'User',
            id: 'id3'
          },
          {
            message: 'Today is 26th of March, 2023',
            sender: 'Chatbot',
            id: 'id4'
          }]);
          // const [chatMessages, setChatMessages] = array; //shortcut for the lines below and it is called array destructuring
         // const chatMessages = array[0]; the current data 
         // const setChatMessages = array[1]; the function to update the data
                                
        return (
          <div className="app-container"> 
          
           
           <ChatMessages 
            chatMessages={chatMessages}
           />
           <ChatInput
            chatMessages={chatMessages}
            setChatMessages={setChatMessages}
           />
          </div>
        );
      }

export default App

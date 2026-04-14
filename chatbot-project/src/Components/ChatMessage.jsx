import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/user.png';
import'./ChatMessage.css';

export function ChatMessage({message, sender}) {
       //const message = props.message;
       //const sender = props.sender;
       // const {message, sender} = props;

       /*
          if (sender === 'Chatbot') {
            return (
              <div> 
                <img src="robot.png" width="50" />
                {message} 
              </div>
            );
          }
        */
        return (
          <div className={
            sender === 'User'
             ? 'chat-message-user' 
             : 'chat-message-chatbot'
          }> 
            { sender === 'Chatbot' && (
              <img src={RobotProfileImage} className='chat-message-profile' />

            )}
            <div className='chat-message-text'>
              {message} 
            </div>
            { sender === 'User' && (
              <img src={UserProfileImage} className='chat-message-profile' />
            ) }
          </div>
        );
      }

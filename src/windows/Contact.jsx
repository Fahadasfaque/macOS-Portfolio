import { WindowControls } from "#components";
import { socials } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";

const Contact = () => {
  return (
    <>
      <div data-hide-cursor="true" id="window-header">
        <WindowControls target="contact" />
        <h2>Contact</h2>
      </div>

      <div data-hide-cursor="true" className="p-5 space-y-5">
        <img src="/images/me.jpg" alt="Fahad" className="w-20 h-20 rounded-full"/>
        <h3>Let's Connect</h3>
        <p>Got an Idea? A bug to squash? or Just wanna talk teach? I'm in.</p>
        <p>fahadasfaque0786@gamil.com</p>
        <ul>
            {socials.map(({id,text,icon,bg,link})=>(
                <li key={id} style={{backgroundColor:bg}}>
                    <a href={link} target="_blank" rel="noonpener noreferrer" title={text}>
                        <img src={icon} alt={text} className="size-5"/>
                        <p>{text}</p>
                    </a>
                </li>
            ))}
        </ul>
      </div>
    </>
  );
};

const ContactWindow = WindowWrapper(Contact, "contact");

export default ContactWindow;
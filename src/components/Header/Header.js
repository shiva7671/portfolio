import {ContactBanner,SocialContainer,Link,Mail,Phone} from "./StyledComponents.js"
import { MdEmail, MdPhone } from "react-icons/md";
import { FaInstagram, FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";


const Header=()=>{
    return(
        <>
            <ContactBanner>
                <SocialContainer>
                    <Link target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/shiva_vilasagaram/" alt="Instagram"><FaInstagram/></Link>
                    <Link target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/shiva-kumar7671/"><FaLinkedin/></Link>
                    <Link target="_blank" rel="noopener noreferrer" href="https://github.com/shiva7671"><FaGithub/></Link>
                    <Link target="_blank" rel="noopener noreferrer" href=""><FaTwitter/></Link>
                </SocialContainer>
                <Mail><MdEmail/>shiva8184951@gmail.com</Mail>
                <Phone><MdPhone/>+91 76719 65460</Phone>
            </ContactBanner>

        </>
    )
}

export default Header
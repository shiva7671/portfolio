import {ContactBanner,SocialContainer,Link,Mail,Phone} from "./StyledComponents.js"
import { MdEmail, MdPhone } from "react-icons/md";
import { FaInstagram, FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";


const Header=()=>{
    return(
        <>
            <ContactBanner>
                <SocialContainer>
                    <Link target="_blank" rel="noopener noreferrer" href="" alt="Instagram"><FaInstagram/></Link>
                    <Link target="_blank" rel="noopener noreferrer" href=""><FaLinkedin/></Link>
                    <Link target="_blank" rel="noopener noreferrer" href=""><FaGithub/></Link>
                    <Link target="_blank" rel="noopener noreferrer" href=""><FaTwitter/></Link>
                </SocialContainer>
                <Mail><MdEmail/>shiva8184951@gmail.com</Mail>
                <Phone><MdPhone/>+91 76719 65460</Phone>
            </ContactBanner>

        </>
    )
}

export default Header
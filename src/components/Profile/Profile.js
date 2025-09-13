import {Heading,Container,ProfileHeaderWrapper,ProfileBanner,BannerCircle,CameraButton,ProfileAvatar,NameRow,ProfileName,VerifiedIcon,Pronoun,Description,ProfileContent,HiddenFileInput, HomeRedirectButton } from "./StyledComponents.js"
import Education from "../Education/Education.js"
import Skills from "../Skills/Skills.js"
import {useState, useEffect} from "react";
import { FaCamera } from 'react-icons/fa';
import { TfiShield } from "react-icons/tfi";

const Profile=()=>{
    const [coverUrl, setCoverUrl] = useState("");

    const COVER_KEY = "profile_cover_image";

    // Load from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem(COVER_KEY);
        if (stored) setCoverUrl(stored);
    }, []);

    const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
        setCoverUrl(reader.result);
        localStorage.setItem(COVER_KEY, reader.result);
    };
    reader.readAsDataURL(file);
  };
    return(
        <>
            <HomeRedirectButton />
            <Heading>Profile</Heading>
            <Container>
                <ProfileHeaderWrapper>
                    <ProfileBanner coverUrl={coverUrl}>
                        <BannerCircle />
                        <CameraButton>
                            <FaCamera />
                            <HiddenFileInput
                                    type="file"
                                    accept="image/*"
                                    onChange={handleCoverChange}
                                    title="Upload cover image"
                                />
                        </CameraButton>
                    </ProfileBanner>
                    <ProfileAvatar src="https://res.cloudinary.com/dykeae34v/image/upload/v1757743559/my_image_iuryg2.jpg" alt="Profile" />
                    <ProfileContent>
                        <NameRow>
                            <ProfileName>Vilasagaram Shiva Kumar</ProfileName>
                            <VerifiedIcon>
                                <TfiShield size={19} />
                            </VerifiedIcon>
                            <Pronoun>He/Him</Pronoun>
                        </NameRow>
                        <Description>
                            Data_Science | Python | Full Stack | FrontEnd | BackEnd | Django | React JS
                        </Description>
                        <Description>shiva8184951@gmail.com | +91 7671965460
                        </Description>
                        <Description>Karimnagar | Telangana
                        </Description>
                    </ProfileContent>
                </ProfileHeaderWrapper>
            </Container>
            <Education/>
            <Skills/>
        </>
    )
}

export default Profile
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';


export const BackButton = styled.button`
  display: flex;
  align-items: center;
  padding: 0.55rem 1.4rem 0.55rem 1rem;
  font-family: 'Poppins', 'Segoe UI', Arial, sans-serif;
  font-size: 1rem;
  font-weight: 600;
  color: #fff;
  text-decoration:none;
  background: linear-gradient(90deg, #7873f5 0%, #ff6ec4 100%);
  border: none;
  border-radius: 24px;
  cursor: pointer;
  margin-top: 1.2rem;
  box-shadow: 0 2px 12px rgba(120, 115, 245, 0.12);
  transition: background 0.3s, box-shadow 0.3s, transform 0.15s;
  outline: none;
  gap: 0.7em;
  
  &:hover {
    background: linear-gradient(90deg, #4ade80 10%, #facc15 90%);
    transform: translateY(-2px) scale(1.03);
    box-shadow: 0 4px 18px rgba(120, 115, 245, 0.28);
  }

  &:active {
    transform: scale(0.97);
  }
`;



export function HomeRedirectButton() {
  const navigate = useNavigate();

  const handleRedirect = () => {
    navigate('/');   // This will send the user to the home page ("/")
  };

  return (
    <BackButton onClick={handleRedirect}>
      Go Home
    </BackButton>
  );
}

export const Heading = styled.h1`
  font-family: 'Poppins', 'Segoe UI', Arial, sans-serif;
  font-size: 2.2rem;
  font-weight: 800;
  text-align:center;
  letter-spacing: 1.5px;
  background: linear-gradient(
    90deg,
    #ff6ec4 0%,
    #7873f5 40%,
    #4ade80 80%,
    #facc15 100%
  );
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  text-shadow: 1px 2px 8px rgba(76, 34, 120, 0.09);
  margin-bottom: 1.5rem;
  text-align: center;
  transition: letter-spacing 0.3s ease;

  &:hover {
    letter-spacing: 4px;
    filter: brightness(1.14) drop-shadow(0 0 8px #ff6ec4aa);
  }

  @media (max-width: 600px) {
    font-size: 1.35rem;
    margin-bottom: 1rem;
  }
`;

export const Container=styled.div`
    width:80%;
    text-align:center;
    margin:0 auto;
    `
// Outer container provides light border-radius and margin
export const ProfileHeaderWrapper = styled.div`
  background: #f5f7f6;
  border-radius: 12px;
  padding-bottom: 60px; // Space for overlayed avatar
  position: relative;
  overflow: visible;
`;

// Top banner background with optional VFX-style circle overlay and camera icon
export const ProfileBanner = styled.div`
  width: 100%;
  height: 170px;
  border-radius: 12px 12px 0 0;
  background: ${({ coverUrl }) =>
    coverUrl
      ? `url(${coverUrl}) center center / 100% 100% no-repeat`
      : 'linear-gradient(90deg, #b0bdbe 0%, #cfd8db 40%, #a8bbc1 100%)'};
  position: relative;
  overflow: hidden;
  background-color: #ddd; /* fallback background color */
`;



export const BannerCircle = styled.div`
  position: absolute;
  left: -100px;
  top: 0;
  width: 380px;
  height: 100%;
  background: #98aeb2;
  border-radius: 50%;
  opacity: 0.55;
`;

export const CameraButton = styled.button`
  position: absolute;
  top: 20px;
  right: 26px;
  background: #fff;
  border: none;
  border-radius: 50%;
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 7px rgba(0,0,0,0.10);
  cursor: pointer;
  svg {
    color: #1391f7;
    width: 21px;
    height: 21px;
  }
`;

export const HiddenFileInput = styled.input`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  opacity: 0;
  cursor: pointer;
`;
// Profile avatar – perfectly circular, overlaps the banner
export const ProfileAvatar = styled.img`
  position: absolute;
  left: 32px;
  top: 90px;
  width: 130px;
  height: 130px;
  border: 6px solid #fff;
  border-radius: 50%;
  object-fit: cover;
  background: #dddddd;
  z-index: 2;

  @media (max-width: 550px) {
    position: static;
    display: block;
    margin: 0 auto;
    width: 110px;
    height: 110px;
  }
`;


export const ProfileContent = styled.div`
    display:flex;
    flex-direction:column;
    align-items:flex-start;
    margin-left: 30px;
    padding-top: 55px;
    padding-bottom: 22px;

    @media (max-width: 550px) {
        display:flex;
        flex-direction:column;
        margin-left: 0px;
        padding-top: 30px; // Stack below the avatar on mobile
    }
`;

export const NameRow = styled.div`
    display:flex;
    align-items: center;
    gap: 8px; // Space between name and icon
`;
export const ProfileName = styled.h2`
  font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
  font-size: 1.7rem;
  font-weight: 700;
  color: #222;
  margin: 0;
`;

export const VerifiedIcon = styled.span`
  display: flex;
  align-items: center;
  color: #45494b;
  font-size: 1.2rem;
  margin-top:
`;

export const Pronoun = styled.span`
  font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
  font-size: 1rem;
  color: #828282;
  margin-left: 0px;
  font-weight: 400;
`;

export const Description = styled.div`
  font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
  color: #222;
  font-size: 1.03rem;
  font-weight: 400;
  margin-top: 2px;
  margin-bottom: 4px;
`;
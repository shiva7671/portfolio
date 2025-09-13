import styled from "styled-components";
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

// Container that centers all project cards horizontally and wraps on smaller screens
export const MainContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
  width: 95%;
  margin: 2rem auto;
`;

// Individual project card container with gradient background, shadow, and rounded corners
export const Container = styled.a`
  display: flex;
  flex-direction: column;
  text-decoration:none;
  height: 450px;
  width: 320px;
  border-radius: 12px;
  box-shadow:
    0 8px 16px rgba(0, 0, 0, 0.12),
    0 6px 20px rgba(0, 0, 0, 0.08);
  background: linear-gradient(
    45deg,
    #ff6ec4 0%,
    #7873f5 25%,
    #4ade80 50%,
    #facc15 75%,
    #ec4899 100%
  );
  background-size: 400% 400%;
  animation: gradientShift 15s ease infinite;
  padding: 1rem 1.2rem;
  box-sizing: border-box;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow:
      0 12px 24px rgba(0, 0, 0, 0.2),
      0 10px 30px rgba(0, 0, 0, 0.15);
  }

  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
`;

// Project image with consistent sizing and top rounded corners
export const PrImage = styled.img`
  width: 100%;
  height: auto;
  aspect-ratio: 16/7;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  object-fit: contain;
  background: #fff;

  user-select: none;

  @media (max-width: 900px) {
    aspect-ratio: 16/9;
    max-height: 90px;
  }

  @media (max-width: 480px) {
    aspect-ratio: 16/10;
    max-height: 120px;
  }
`;


// Title styling - bold, medium-large font, white color with subtle shadow for readability on gradient
export const Title = styled.h1`
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-weight: 700;
  font-size: 1.3rem;
  color: #fff;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.7);
  margin-bottom: 0.1rem;
`;

// Description styling - lighter font, smaller size, white color with slight transparency for subtlety
export const Description = styled.p`
  font-family: 'Roboto', sans-serif;
  font-weight: 400;
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.4;
  flex-grow: 1;
  user-select: none;
`;

// Responsive adjustments for tablets and mobile
export const ResponsiveWrapper = styled.div`
  @media (max-width: 900px) {
    ${MainContainer} {
      justify-content: center;
      gap: 1.4rem;
    }
    ${Container} {
      width: 280px;
      height: auto;
    }
    ${PrImage} {
      height: 90px;
    }
    ${Title} {
      font-size: 1.1rem;
    }
    ${Description} {
      font-size: 0.9rem;
    }
  }

  @media (max-width: 480px) {
    ${MainContainer} {
      flex-direction: column;
      align-items: center;
      gap: 1.5rem;
      width: 90%;
    }
    ${Container} {
      width: 100%;
      max-width: 340px;
      height: auto;
    }
    ${PrImage} {
      height: 120px;
    }
    ${Title} {
      font-size: 1.2rem;
    }
    ${Description} {
      font-size: 1rem;
    }
  }
`;

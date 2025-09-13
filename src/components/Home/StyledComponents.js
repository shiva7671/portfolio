import styled from "styled-components";

export const Head= styled.div`
  margin-top: 40px;
  text-align: center;
`;
export const Logo=styled.img`
    height:100px;
    width:100px;
    background:transparent;
    `
export const Heading = styled.h1`
  font-size: 3rem;
  color: #222831;
  letter-spacing: 2px;
  font-weight: 900;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 2.3rem;
  }

  @media (max-width: 480px) {
    font-size: 1.8rem;
  }
`;

export const Role = styled.p`
  font-size: 1.25rem;
  color: #393e46;
  text-align: center;
  margin-top: 8px;
  font-weight: 500;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
  }
`;

export const MainContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: center;
  gap: 30px;
  padding: 30px 20px;
  max-width: 1100px;
  margin: 0 auto;

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 20px 15px;
  }
`;

export const ProjectContainer = styled.a`
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 220px;
  width: 220px;
  font-size:30px;
  margin: 0;
  padding: 15px 28px;
  font-weight: 700;
  color: white;
  background: linear-gradient(90deg, #6a11cb 0%, #2575fc 100%);
  border-radius: 30px;
  text-decoration: none;
  text-align: center;
  cursor: pointer;
  box-shadow: 0 6px 12px rgba(101, 56, 233, 0.35);
  transition: background 0.3s ease;

  &:hover,
  &:focus {
    background: linear-gradient(90deg, #2575fc 0%, #6a11cb 100%);
    outline: none;
  }

  @media (max-width: 768px) {
    height: 180px;
    width: 100%;
  }

  @media (max-width: 480px) {
    height: 160px;
    font-size: 1rem;
    padding: 12px 20px;
  }
`;

export const ProfileContainer = styled.a`
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 220px;
  width: 220px;
  margin: 0;
  padding: 15px 28px;
  font-weight: 700;
  font-size:30px;
  background-color: #f13c20;
  color: white;
  border-radius: 30px;
  text-decoration: none;
  text-align: center;
  cursor: pointer;
  box-shadow: 0 6px 12px rgba(241, 60, 32, 0.35);
  transition: background-color 0.3s ease;

  &:hover,
  &:focus {
    background-color: #c32b16;
    outline: none;
  }

  @media (max-width: 768px) {
    height: 180px;
    width: 100%;
  }

  @media (max-width: 480px) {
    height: 160px;
    font-size: 1rem;
    padding: 12px 20px;
  }
`;

export const Skills = styled.h2`
  font-weight: 700;
  color: white;
  text-align: center;
  margin-bottom: 15px;
  letter-spacing: 1.3px;
`;

// Container wrapping the skills list
export const SkillsContainer = styled.section`
  width: 320px;
  height: 250px;
  padding: 30px 30px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  background: linear-gradient(90deg, #2193b0 0%, #6dd5ed 100%);
  border-radius: 25px;
  box-shadow: 0 8px 20px rgba(101, 56, 233, 0.35);
  color: white;
  font-weight: 600;
  font-size: 1.3rem;
  letter-spacing: 0.04em;
  text-align: center;

  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: -60%;
    left: -30%;
    width: 200%;
    height: 200%;
    background: linear-gradient(
      60deg,
      rgba(255, 255, 255, 0.15) 25%,
      rgba(255, 255, 255, 0.05) 50%,
      rgba(255, 255, 255, 0.15) 75%
    );
    animation: shimmer 4s infinite linear;
    transform: rotate(25deg);
    pointer-events: none;
  }

  @keyframes shimmer {
    0% {
      transform: translateX(-100%) rotate(25deg);
    }
    100% {
      transform: translateX(100%) rotate(25deg);
    }
  }

  @media (max-width: 768px) {
    width: 100%;
    height: auto;
    padding: 25px 20px;
    font-size: 1.1rem;
    margin-bottom: 30px;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
    width: 95%;
    height: auto;
  }
`;

// Display skills as simple text in a list without button styles
export const SkillsList = styled.ul`
  list-style-type: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 18px;
`;

export const ListEle = styled.li`
  font-size: 1.3rem;
  color: white;
  font-weight: 700;
  background: transparent;
  padding: 8px 16px;
  border-radius: 0;
  box-shadow: none;

  @media (max-width: 480px) {
    font-size: 1.1rem;
  }
`;


import styled from "styled-components";

export const SkillsContainer = styled.div`
  width: 80%;
  margin: 0 auto;
  @media (max-width: 900px) {
    width: 96%;
  }
`;

export const SectionWrapper = styled.div`
  margin-top: 20px;
  background: #f5f7f6;
  border-radius: 12px;
  padding: 25px 25px 20px 25px;
  position: relative;
  overflow: visible;

  @media (max-width: 600px) {
    padding: 14px 10px 20px 10px;
  }
`;

export const SectionHeading = styled.h2`
  font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
  font-size: 1.7rem;
  font-weight: 600;
  color: #222;
  margin: 0 0 14px 0;

  @media (max-width: 600px) {
    font-size: 1.25rem;
  }
`;

export const SkillList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 22px;

  @media (max-width: 600px) {
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 16px;
  }
`;

export const SkillItem = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 10px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 1px 6px rgb(0 0 0 / 0.1);
  cursor: default;
  transition: box-shadow 0.2s ease;

  &:hover {
    box-shadow: 0 6px 18px rgb(0 0 0 / 0.15);
  }
`;

export const SkillIcon = styled.img`
  width: 34px;
  height: 34px;
  object-fit: contain;

  @media (max-width: 600px) {
    width: 28px;
    height: 28px;
  }
`;

export const SkillName = styled.span`
  font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
  font-size: 1.02rem;
  color: #222;

  @media (max-width: 600px) {
    font-size: 0.93rem;
  }
`;
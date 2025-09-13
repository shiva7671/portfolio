import styled from "styled-components";

export const Container = styled.div`
  width: 80%;
  margin: 0 auto;
  @media (max-width: 900px) {
    width: 96%;
  }
`;

export const ProfileHeaderWrapper = styled.div`
  margin-top: 20px;
  background: #f5f7f6;
  border-radius: 12px;
  padding: 25px 25px 0 25px;
  position: relative;
  overflow: visible;

  @media (max-width: 600px) {
    padding: 13px 4px 0 4px;
  }
`;

export const Heading = styled.h2`
  font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
  font-size: 1.7rem;
  font-weight: 600;
  color: #222;
  margin: 0;
  margin-bottom: 12px;
  @media (max-width: 600px) {
    font-size: 1.15rem;
  }
`;

export const EduList = styled.ul`
  list-style: none;
  margin: 16px 0 0 0;
  padding: 0;
`;

export const SchoolItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 15px;
  margin-bottom: 20px;
  position: relative;

  &:not(:last-child) {
    border-bottom: 1px solid #ececec;
    padding-bottom: 13px;
  }

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 7px;
    margin-bottom: 17px;
    padding-bottom: 10px;
  }
`;

export const SchoolLogo = styled.img`
  width: 39px;
  height: 39px;
  border-radius: 6px;
  object-fit: contain;
  background: #fff;

  @media (max-width: 450px) {
    width: 28px;
    height: 28px;
  }
`;

export const SchoolMain = styled.div`
  flex: 1;
  min-width: 0;
`;

export const SchoolName = styled.h3`
  font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
  font-size: 1.06rem;
  font-weight: 700;
  margin: 0;
  color: #222;
`;

export const Degree = styled.div`
  font-size: 0.98rem;
  color: #494949;
  margin-bottom: 2px;
`;

export const Period = styled.div`
  font-size: 0.96rem;
  color: #676767;
`;

export const Grade = styled.div`
  font-size: 0.98rem;
  color: #232728;
  margin-bottom: 4px;
`;

export const MetaRow = styled.div`
  display: flex;
  align-items: center;
  font-size: 0.99rem;
  color: #575e75;
  margin-top: 4px;
  gap: 4px;
`;

export const MetaIcon = styled.span`
  color: #222;
  margin-right: 3px;
  font-size: 1.1em;
`;

export const EditIcon = styled.span`
  position: absolute;
  top: 5px;
  right: 9px;
  font-size: 1.14rem;
  color: #444;
  cursor: pointer;
  opacity: 0.8;
  &:hover { opacity: 1; }
`;
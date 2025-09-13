import {
  Container,
  ProfileHeaderWrapper,
  Heading,
  EduList,
  SchoolItem,
  SchoolLogo,
  SchoolMain,
  SchoolName,
  Degree,
  Period,
  Grade,
  MetaRow,
  MetaIcon,
  EditIcon
} from "./StyledComponents.js";
import { FaLaptopCode } from "react-icons/fa";
import { FiEdit2 } from "react-icons/fi";

const Education = () => (
  <Container>
    <ProfileHeaderWrapper>
      <Heading>Education</Heading>
      <EduList>
        <SchoolItem>
          <SchoolLogo src="https://res.cloudinary.com/dykeae34v/image/upload/v1757777990/nnrg_yrxzt4.png" alt="NNRG" />
          <SchoolMain>
            <SchoolName>Nalla Narasimha Reddy Education Society Group of Institutions</SchoolName>
            <Degree>B.Tech, Data Science</Degree>
            <Period>Dec 2021 – Jun 2025</Period>
            <Grade>Grade: 7.16</Grade>
            <MetaRow>
              <MetaIcon><FaLaptopCode /></MetaIcon>
              Python full stack developer
            </MetaRow>
          </SchoolMain>
          <EditIcon><FiEdit2 /></EditIcon>
        </SchoolItem>
        <SchoolItem>
          <SchoolLogo src="https://res.cloudinary.com/dykeae34v/image/upload/v1757778103/scjc_jrqefl.jpg" alt="Sri Chaitanya" />
          <SchoolMain>
            <SchoolName>Sri Chaitanya College of Education</SchoolName>
            <Degree>Intermediate, Board of intermediate education</Degree>
            <Period>Mar 2019 – Mar 2021</Period>
            <Grade>Grade: 944</Grade>
          </SchoolMain>
          <EditIcon><FiEdit2 /></EditIcon>
        </SchoolItem>
        <SchoolItem>
          <SchoolLogo src="https://res.cloudinary.com/dykeae34v/image/upload/v1757778173/paramitha_iavylt.png" alt="Paramita" />
          <SchoolMain>
            <SchoolName>Paramita Schools</SchoolName>
            <Degree>Ssc, High School/Secondary Certificate Programs</Degree>
            <Period>Mar 2018 – Mar 2019</Period>
            <Grade>Grade: 9.5</Grade>
          </SchoolMain>
          <EditIcon><FiEdit2 /></EditIcon>
        </SchoolItem>
      </EduList>
    </ProfileHeaderWrapper>
  </Container>
);

export default Education;
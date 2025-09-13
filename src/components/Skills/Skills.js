
import {
  SkillsContainer,
  SectionWrapper,
  SectionHeading,
  SkillList,
  SkillItem,
  SkillIcon,
  SkillName
} from "./StyledComponents.js";

const skillsData = [
  {
    name: "Python Program",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "HTML",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "Javascript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "Bootstrap",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-plain.svg",
  },
  {
    name: "Django",
    icon: "https://cdn.iconscout.com/icon/free/png-256/django-2-282855.png",
  },
  {
    name: "Django Rest Framework",
    icon: "https://cdn.iconscout.com/icon/free/png-256/django-2-282855.png",
  },
  {
    name: "React.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
];

const Skills = () => (
  <SkillsContainer>
    <SectionWrapper>
      <SectionHeading>Skills</SectionHeading>
      <SkillList>
        {skillsData.map(({ name, icon }) => (
          <SkillItem key={name}>
            <SkillIcon src={icon} alt={name} />
            <SkillName>{name}</SkillName>
          </SkillItem>
        ))}
      </SkillList>
    </SectionWrapper>
  </SkillsContainer>
);

export default Skills;
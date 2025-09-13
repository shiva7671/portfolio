import Header from "../Header/Header.js"
import {MainContainer,Head,Logo,Heading,Role,Skills,ProjectContainer,ProfileContainer,SkillsContainer,SkillsList,ListEle} from "./StyledComponents.js"


const Home=()=>{
    return(
        <>
        <Header/>
        <Head><Logo src="https://res.cloudinary.com/dykeae34v/image/upload/v1757483565/image-logo_xkbnsj.png"/><Heading>Vilasagaram ShivaKumar</Heading></Head>
        <Role>Python Full Stack | React.js</Role>
        <MainContainer>
        <ProjectContainer href="projects/">Projects</ProjectContainer>
        <ProfileContainer href="profile/">Profile</ProfileContainer>
        <SkillsContainer>
            <Skills>Skills</Skills>
            <SkillsList>
                <ListEle>Python</ListEle>
                <ListEle>Full Stack</ListEle>
                <ListEle>DJango</ListEle>
                <ListEle>React.js</ListEle>
                <ListEle>HTML5</ListEle>
                <ListEle>CSS/CSS3</ListEle>
                <ListEle>Bootstrap</ListEle>
                <ListEle>JavaScript</ListEle>
            </SkillsList>
        </SkillsContainer>
        </MainContainer>
        </>
    )
}

export default Home
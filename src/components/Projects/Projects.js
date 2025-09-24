import {MainContainer,Container,PrImage,Title,Description,Heading,HomeRedirectButton} from "./StyledComponents.js"

const Projects=()=>{
    return(
        <>
        <HomeRedirectButton />
        <Heading>Projects</Heading>
        <MainContainer>
            <Container href="https://github.com/shiva7671/shiva7671-fake-data-view-in-React-tables" target="_blank">
                <PrImage src="https://res.cloudinary.com/dykeae34v/image/upload/v1757502992/react_django_tables_idr24d.png" alt/>
                <Title>Full-Stack Data Simulation and Display Using Django and React</Title>
                <Description>This project uses Django to build APIs that serve JSON data generated with Python and Faker. Django models structure the data in tables, while a React frontend requests and displays this data dynamically, showcasing a full-stack solution for data simulation and presentation</Description>
            </Container>
            <Container href="https://github.com/shiva7671/Django-Form-Submission" target="_blank">
                <PrImage src="https://res.cloudinary.com/dykeae34v/image/upload/v1757503418/form_submission_xp8bes.png" alt/>
                <Title>Smart Student Info System</Title>
                <Description>Student info system with validation & JSON API. Features: HTML forms, server-side validation, responsive UI, error handling. Submit & view student data seamlessly.</Description>
            </Container>
            <Container href="https://github.com/shiva7671/fill-and-display-data" target="_blank">
                <PrImage src="https://res.cloudinary.com/dykeae34v/image/upload/v1757503737/get-post_fenvgp.png" alt/>
                <Title>Form Data Manager with API Integration</Title>
                <Description>Full-stack book discovery platform. Search millions of books, organize personal libraries, track reading progress. Built with Django REST API + React frontend. Features Open Library integration & responsive design..</Description>
            </Container>
            <Container href="https://booksfinder-frontend.onrender.com/" target="_blank">
                <PrImage src="https://res.cloudinary.com/dykeae34v/image/upload/v1757742999/Booksfinder_dzeguw.png" alt/>
                <Title>BooksFinder with OpenAPI Integration</Title>
                <Description>The user-submitted form data is saved into the database using POST requests. The stored data, structured through database models, is retrieved and displayed using GET requests. This process ensures efficient data handling and presentation between the frontend and backend.</Description>
            </Container>
            <Container href="https://github.com/shiva7671/session-management-cookies" target="_blank">
                <PrImage src="https://res.cloudinary.com/dykeae34v/image/upload/v1758175868/session_ilg9ac.png" alt/>
                <Title>Multi-Step Form Submission Workflow</Title>
                <Description>A Django app that collects user input (name, age, course) step-by-step using session cookies to store data temporarily without a database. After the final step, data is displayed and saved in SQLite using a model and ModelForm. It demonstrates handling forms, POST requests, setting/getting cookies, and rendering templates.</Description>
            </Container>
            <Container href="https://authentication-authorization-1-m8ny.onrender.com/" target="_blank">
                <PrImage src="https://res.cloudinary.com/dykeae34v/image/upload/v1758701994/e-seva_ghqdyt.png" alt/>
                <Title>E-Seva Portal</Title>
                <Description>A Django project for secure user authentication and authorization, featuring signup, login, logout, account management, and session protection. Includes easy transaction and settlement tracking for E-Seva users. Built with custom context processors and decorators for clarity and ease of use.</Description>
            </Container>
        </MainContainer>
        </>
    )
}

export default Projects
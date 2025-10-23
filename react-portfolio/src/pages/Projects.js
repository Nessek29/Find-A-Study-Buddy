import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCode, FaDatabase, FaLaptopCode, FaUsers } from 'react-icons/fa';

const ProjectsContainer = styled.div`
  min-height: 100vh;
  padding: 6rem 2rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const Content = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled(motion.h1)`
  font-size: 3rem;
  font-weight: bold;
  color: white;
  text-align: center;
  margin-bottom: 1rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: 2rem;
  }
`;

const Subtitle = styled(motion.p)`
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.8);
  text-align: center;
  margin-bottom: 4rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
`;

const ProjectCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  }
`;

const ProjectHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const ProjectIcon = styled.div`
  font-size: 2rem;
  color: #4ade80;
`;

const ProjectTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  margin: 0;
`;

const ProjectDescription = styled.p`
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const TechTag = styled.span`
  background: rgba(255, 255, 255, 0.2);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 1rem;
`;

const ProjectLink = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: ${props => props.primary ? 'white' : 'transparent'};
  color: ${props => props.primary ? props.theme.colors.primary : 'white'};
  border: 2px solid white;
  border-radius: 25px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.primary ? props.theme.colors.primary : 'white'};
    color: ${props => props.primary ? 'white' : props.theme.colors.primary};
    transform: translateY(-2px);
  }
`;

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Study Buddy App",
      description: "A full-stack web application that connects students for collaborative learning. Features user registration, matching algorithm, real-time chat, and study group management.",
      tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "LocalStorage"],
      icon: FaUsers,
      github: "https://github.com/simbilnessek/study-buddy",
      demo: "#",
      featured: true
    },
    {
      id: 2,
      title: "Student Management System",
      description: "Python-based system for managing student data, study groups, and academic recommendations. Demonstrates OOP principles, data processing, and JSON handling.",
      tech: ["Python", "JSON", "CSV", "OOP", "Data Processing"],
      icon: FaDatabase,
      github: "https://github.com/simbilnessek/student-management",
      demo: "#",
      featured: true
    },
    {
      id: 3,
      title: "Portfolio Website",
      description: "Modern, responsive portfolio website built with React. Features smooth animations, mobile-first design, and interactive components showcasing development skills.",
      tech: ["React", "Styled Components", "Framer Motion", "React Router"],
      icon: FaLaptopCode,
      github: "https://github.com/simbilnessek/portfolio",
      demo: "#",
      featured: true
    },
    {
      id: 4,
      title: "Data Analysis Tool",
      description: "Python script for analyzing student performance data and generating insights. Includes data visualization and statistical analysis capabilities.",
      tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Statistics"],
      icon: FaCode,
      github: "https://github.com/simbilnessek/data-analysis",
      demo: "#",
      featured: false
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <ProjectsContainer>
      <Content>
        <Title
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Projects
        </Title>
        
        <Subtitle
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          A collection of projects showcasing my skills in web development, 
          data processing, and software engineering
        </Subtitle>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <ProjectsGrid>
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <ProjectCard
                  key={project.id}
                  variants={cardVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ProjectHeader>
                    <ProjectIcon>
                      <Icon />
                    </ProjectIcon>
                    <ProjectTitle>{project.title}</ProjectTitle>
                  </ProjectHeader>
                  
                  <ProjectDescription>
                    {project.description}
                  </ProjectDescription>
                  
                  <TechStack>
                    {project.tech.map((tech, index) => (
                      <TechTag key={index}>{tech}</TechTag>
                    ))}
                  </TechStack>
                  
                  <ProjectLinks>
                    <ProjectLink
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaGithub />
                      Code
                    </ProjectLink>
                    
                    <ProjectLink
                      href={project.demo}
                      primary
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaExternalLinkAlt />
                      Demo
                    </ProjectLink>
                  </ProjectLinks>
                </ProjectCard>
              );
            })}
          </ProjectsGrid>
        </motion.div>
      </Content>
    </ProjectsContainer>
  );
};

export default Projects;

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaCode, FaLaptopCode, FaDatabase } from 'react-icons/fa';

const HomeContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const Content = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }
`;

const TextContent = styled.div`
  color: white;
`;

const Greeting = styled(motion.h1)`
  font-size: 1.2rem;
  font-weight: 400;
  margin-bottom: 0.5rem;
  opacity: 0.9;
`;

const Name = styled(motion.h2)`
  font-size: 3.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #fff, #e0e0e0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: 2.5rem;
  }
`;

const Title = styled(motion.h3)`
  font-size: 1.5rem;
  font-weight: 300;
  margin-bottom: 2rem;
  opacity: 0.9;
`;

const Description = styled(motion.p)`
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 2rem;
  opacity: 0.9;
  max-width: 500px;
`;

const ButtonGroup = styled(motion.div)`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    justify-content: center;
  }
`;

const Button = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: ${props => props.primary ? 'white' : 'transparent'};
  color: ${props => props.primary ? props.theme.colors.primary : 'white'};
  border: 2px solid white;
  border-radius: 50px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    background: ${props => props.primary ? props.theme.colors.primary : 'white'};
    color: ${props => props.primary ? 'white' : props.theme.colors.primary};
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  }
`;

const VisualContent = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const CodeBlock = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  max-width: 400px;
  width: 100%;
`;

const CodeLine = styled.div`
  color: #4ade80;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
  opacity: 0.8;

  &:nth-child(2) {
    color: #60a5fa;
    margin-left: 1rem;
  }

  &:nth-child(3) {
    color: #fbbf24;
    margin-left: 2rem;
  }

  &:nth-child(4) {
    color: #f472b6;
    margin-left: 1rem;
  }
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 2rem;
`;

const SkillItem = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const SkillIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 0.5rem;
  color: #4ade80;
`;

const SkillName = styled.span`
  font-size: 0.9rem;
  font-weight: 500;
`;

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const skills = [
    { name: 'JavaScript', icon: FaCode },
    { name: 'React', icon: FaLaptopCode },
    { name: 'Python', icon: FaDatabase }
  ];

  return (
    <HomeContainer>
      <Content>
        <TextContent>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <Greeting variants={itemVariants}>
              Hello, I'm
            </Greeting>
            
            <Name variants={itemVariants}>
              Simbil Nessek
            </Name>
            
            <Title variants={itemVariants}>
              Software Development Student
            </Title>
            
            <Description variants={itemVariants}>
              Passionate about creating innovative solutions and learning new technologies. 
              Currently pursuing Computer Science with a focus on web development, 
              data processing, and software engineering.
            </Description>
            
            <ButtonGroup variants={itemVariants}>
              <Button
                primary
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaEnvelope />
                Get In Touch
              </Button>
              
              <Button
                href="/projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaGithub />
                View Projects
              </Button>
            </ButtonGroup>
          </motion.div>
        </TextContent>

        <VisualContent>
          <CodeBlock
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <CodeLine>const developer = {</CodeLine>
            <CodeLine>  name: "Simbil Nessek",</CodeLine>
            <CodeLine>  skills: ["JavaScript", "Python", "React"],</CodeLine>
            <CodeLine>  passion: "Creating amazing apps"</CodeLine>
            <CodeLine>};</CodeLine>
            
            <SkillsGrid>
              {skills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <SkillItem
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1 + index * 0.2 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <SkillIcon>
                      <Icon />
                    </SkillIcon>
                    <SkillName>{skill.name}</SkillName>
                  </SkillItem>
                );
              })}
            </SkillsGrid>
          </CodeBlock>
        </VisualContent>
      </Content>
    </HomeContainer>
  );
};

export default Home;

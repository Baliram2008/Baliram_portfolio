import { SiPython, SiNumpy, SiPandas, SiMysql, SiScikitlearn } from 'react-icons/si'
import { FaChartBar } from 'react-icons/fa'

/* ------------------------------------------------------------------
   ALL TEXT ON THE SITE LIVES IN THIS FILE.
   To change anything (name, bio, skills, links), edit it here and save.
------------------------------------------------------------------- */

export const PROFILE = {
  name: 'Baliram Pawar',
  role: 'Aspiring AI / ML Engineer',
  badge: 'BCA Student · Pune, India',
  intro:
    'I turn raw data into systems that learn. I am building a strong foundation in Python, data and machine learning, one concept at a time.',
  // Words that rotate in the hero: "Exploring ___"
  exploring: ['AI & Machine Learning', 'Data Analysis', 'Python Programming'],

  location: 'Pune, India',
  email: 'balirampawar2008@gmail.com',
  github: 'https://github.com/Baliram2008',
  linkedin: 'https://www.linkedin.com/in/baliram-pawar-014706367',

  // Contact form (Formspree)
  formEndpoint: 'https://formspree.io/f/mkodvajv',

  // Resume button. Leave empty to hide it.
  // To enable: put your PDF in the "public" folder (e.g. public/Baliram_Pawar_Resume.pdf)
  // and set this to '/Baliram_Pawar_Resume.pdf'
  resumeUrl: '',
}

export const ABOUT = {
  paragraph:
    'I am a second-year BCA student with a focused interest in AI and machine learning. I am building a strong foundation in data and problem-solving through consistent practice and structured learning. My goal is to become an engineer who creates reliable, intelligent systems that solve real problems, and I am eager to learn, collaborate and grow.',
  facts: [
    { label: 'Based in', value: 'Pune, India' },
    { label: 'Focus', value: 'AI & Machine Learning' },
    { label: 'Approach', value: 'Consistent practice, one concept at a time' },
  ],
}

export const SKILLS = [
  {
    name: 'Python',
    category: 'Programming Language',
    icon: SiPython,
    color: '#4B8BBE',
    desc: 'Building strong fundamentals through problem-solving and small programs, the base for everything I do in data and machine learning.',
  },
  {
    name: 'NumPy',
    category: 'Numerical Computing',
    icon: SiNumpy,
    color: '#4DABCF',
    desc: 'Working with arrays and numerical operations, the fast computation layer that data science and ML libraries are built on.',
  },
  {
    name: 'Pandas',
    category: 'Data Analysis',
    icon: SiPandas,
    color: '#E70488',
    desc: 'Loading, cleaning and analysing tabular data with DataFrames, turning raw datasets into something ready for modelling.',
  },
  {
    name: 'Matplotlib',
    category: 'Data Visualisation',
    icon: FaChartBar,
    color: '#2F8FCB',
    desc: 'Visualising data with charts and plots to spot patterns, compare results and explain findings clearly.',
  },
  {
    name: 'MySQL',
    category: 'Database',
    icon: SiMysql,
    color: '#00A3C4',
    desc: 'Writing queries and structuring relational databases to store, retrieve and analyse data for real applications.',
  },
  {
    name: 'Machine Learning',
    category: 'Core Focus',
    icon: SiScikitlearn,
    color: '#F7931E',
    desc: 'Learning the core concepts, from training models to evaluating them, and applying them step by step with Python.',
  },
]

/* ------------------------------------------------------------------
   PROJECTS
   While this list is empty, the site shows a clean "coming soon" card
   with a link to your GitHub. To add a project, copy the example below
   into the list (remove the // at the start of each line).

   {
     title: 'House Price Prediction',
     description: 'Predicts house prices from a public dataset using Python and scikit-learn.',
     tags: ['Python', 'Pandas', 'Machine Learning'],
     github: 'https://github.com/Baliram2008/your-repo-name',
     live: '',   // optional: link to a live demo, or leave empty
   },
------------------------------------------------------------------- */
export const PROJECTS = []

export const EDUCATION = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'University Of Mysore',
    status: 'Currently pursuing · Second year',
    focus: 'AI & Machine Learning',
  },
]

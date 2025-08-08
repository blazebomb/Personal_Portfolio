import user_image from './user-image.png';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import firebase from './firebase.png';
import figma from './figma.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo2.png';
import logo_dark from './logo_dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import profile_img from './profile-img.png';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';
import moon_icon from './moon_icon.png';
import sun_icon from './sun_icon.png';
import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_black from './menu-black.png';
import menu_white from './menu-white.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import web_icon from './web-icon.png';
import mobile_icon from './mobile-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';
import github_icon from './github_icon.png';
import linkedin_icon from './linkedin_icon.png';
import react_icon from './react.svg';

export const assets = {
    user_image,
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    firebase,
    figma,
    git,
    linkedin_icon,
    mongodb,
    react_icon,
    right_arrow_white,
    logo,
    github_icon,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    profile_img,
    download_icon,
    hand_icon,
    header_bg_color,
    moon_icon,
    sun_icon,
    arrow_icon,
    arrow_icon_dark,
    menu_black,
    menu_white,
    close_black,
    close_white,
    web_icon,
    mobile_icon,
    ui_icon,
    graphics_icon,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark
};

export const workData = [
    {
        title: 'Planzee - Travel Planning App',
        description: 'Full-stack travel planning application with trip management, location tracking, Google Maps integration, and secure GitHub OAuth authentication using NextAuth.js. Built with Next.js 15, TypeScript, PostgreSQL, and Prisma.',
        bgImage: '/work-1.png',
        link: 'https://planzee-yr7j.vercel.app/',
        github: 'https://github.com/blazebomb/planzee',
        tech: 'Next.js 15, TypeScript, PostgreSQL, Prisma, NextAuth.js, Tailwind CSS'
    },
    {
        title: 'Frendz - Social Platform',
        description: 'Real-time social platform where users can share thoughts, engage through likes and comments. Features include WebSocket integration, Clerk authentication, user profiles, and search functionality. Currently in beta.',
        bgImage: '/work-2.png',
        link: 'https://frendz-nu.vercel.app/',
        github: 'https://github.com/blazebomb/Frendz',
        tech: 'Next.js, React, Tailwind CSS, WebSockets, Clerk'
    },
    {
        title: 'Tracksphere - Issue Tracker',
        description: 'Full-stack issue management system with role-based access control, markdown editor, issue assignment, and status updates. Built with modern UI using Radix UI and Tailwind CSS.',
        bgImage: '/work-3.png',
        link: 'https://github.com/blazebomb/tracksphere',
        github: 'https://github.com/blazebomb/tracksphere',
        tech: 'Next.js 15, TypeScript, PostgreSQL, Prisma, NextAuth.js'
    },
    {
        title: 'FrēeVoice - Voice Cloning',
        description: 'Real-time voice cloning app using Chatterbox-TTS, enabling users to generate speech from reference audio and prompts. Deployed on Hugging Face Spaces with Gradio interface.',
        bgImage: '/work-4.png',
        link: 'https://huggingface.co/spaces/ashishwasfound/voice-cloning-freeAndClose',
        tech: 'Python, Chatterbox-TTS, PyTorch, Gradio'
    }
];

export const serviceData = [
    { icon: assets.web_icon, title: 'Full-Stack Web Development', description: 'Building complete web applications with React, Next.js, Node.js, and modern databases like PostgreSQL and MongoDB.', link: '' },
    { icon: assets.ui_icon, title: 'UI/UX Design & Frontend', description: 'Creating responsive and intuitive user interfaces with React, Tailwind CSS, and modern design principles.', link: '' },
    { icon: assets.mobile_icon, title: 'Backend Development', description: 'Developing robust APIs and server-side applications using Node.js, Express.js, Prisma, and authentication systems.', link: '' },
    { icon: assets.code_icon, title: 'Real-time Applications', description: 'Building interactive applications with WebSocket integration, real-time features, and modern deployment strategies.', link: '' }
]


export const infoList = [
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Languages & Frameworks', description: 'JavaScript, TypeScript, Python, React, Next.js, Node.js, Express.js, HTML, CSS' },
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'Bachelor of Science in Electronics and Communication, Sagar Institute of Research and Technology, Bhopal (2022-2026)' },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Projects & Databases', description: 'Built 5+ full-stack projects using MongoDB, PostgreSQL, Prisma, Mongoose with deployment on Vercel' }
];

export const toolsData = [
    assets.vscode, assets.react_icon, assets.mongodb, assets.git, assets.figma
];
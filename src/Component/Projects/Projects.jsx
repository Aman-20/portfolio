import React from 'react'
import styles from "./Projects.module.css"

const Projects = () => {
  return (
    <section id='projects' className={styles.container}>
        <h1>PROJECTS</h1>

        <div className={styles.allcard}>

        <div className={styles.card}>
            
            <img className={styles.cardimg} src="/assets/projects/project1.png" alt='project' />

            <p className={styles.cardtitle}>Task Manager</p>

            <p className={styles.carddesc}>A full-stack task management app with secure user authentication and complete CRUD operations. Includes search, sorting, and pagination to keep large task lists organized.</p>

            <div className={styles.cardtag}>
                <p>React</p>
                <p>NodeJs</p>
                <p>Express</p>
                <p>MongoDB</p>
                <p>JWT Auth</p>
                <p>REST API</p>
            </div>

            <div className={styles.cardbtn}>
                <a href='https://task-manager-mern-umber.vercel.app' target='_blank'>Demo</a>
                <a href='https://github.com/Aman-20/Task-Manager-MERN.git' target='_blank'>Source</a>
            </div>
        </div>

        <div className={styles.card}>
            
            <img className={styles.cardimg} src="/assets/projects/project2.png" alt='project' />

            <p className={styles.cardtitle}>CloudDrive</p>

            <p className={styles.carddesc}>A full-stack file storage app where users can sign up, verify their email, and securely upload and manage files. Uses Resend for email-based authentication and Cloudinary for cloud file storage.</p>

            <div className={styles.cardtag}>
                <p>React</p>
                <p>NodeJs</p>
                <p>Express</p>
                <p>MongoDB</p>
                <p>Cloudinary</p>
                <p>Resend API</p>
            </div>

            <div className={styles.cardbtn}>
                <a href='https://cloud-drive-mern.vercel.app' target='_blank'>Demo</a>
                <a href='https://github.com/Aman-20/cloud-drive-mern.git' target='_blank'>Source</a>
            </div>
        </div>

        <div className={styles.card}>
            
            <img className={styles.cardimg} src="/assets/projects/project3.jpg" alt='project' />

            <p className={styles.cardtitle}>Authentication Boilerplate</p>

            <p className={styles.carddesc}>A production-ready authentication starter that handles the complete user auth lifecycle: signup with email OTP verification, login, forgot and reset password, and a protected dashboard.</p>

            <div className={styles.cardtag}>
                <p>React</p>
                <p>Node.js</p>
                <p>MongoDB</p>
                <p>Email OTP</p>
            </div>

            <div className={styles.cardbtn}>
                <a href='https://fullstack-authentication-ashy.vercel.app' target='_blank'>Demo</a>
                <a href='https://github.com/Aman-20/fullstack-authentication.git' target='_blank'>Source</a>
            </div>
        </div>
            
        <div className={styles.card}>

            <img className={styles.cardimg} src="/assets/projects/project4.png" alt='project' />

            <p className={styles.cardtitle}>URL Shortener</p>

            <p className={styles.carddesc}>A backend-focused service that turns long URLs into short, shareable links and tracks click analytics for each one. Protected with JWT-based user authentication.</p>

            <div className={styles.cardtag}>
                <p>Node.js</p>
                <p>Express.js</p>
                <p>MongoDB</p>
                <p>EJS</p>
                <p>JWT Auth</p>
                <p>Analytics</p>
            </div>

            <div className={styles.cardbtn}>
                <a href='https://nodejs-url-shortener-crt6.onrender.com' target='_blank'>Demo</a>
                <a href='https://github.com/Aman-20/nodejs-url-shortener.git' target='_blank'>Source</a>
            </div>
        </div>

        <div className={styles.card}>
            
            <img className={styles.cardimg} src="/assets/projects/project5.png" alt='project' />

            <p className={styles.cardtitle}>Blog Platform</p>

            <p className={styles.carddesc}>A server-rendered blogging platform where authenticated users can write, edit, and manage their own posts. Built with a clean REST API structure and protected routes.</p>

            <div className={styles.cardtag}>
                <p>Node.js</p>
                <p>Express</p>
                <p>MongoDB</p>
                <p>EJS</p>
                <p>JWT Auth</p>
            </div>

            <div className={styles.cardbtn}>
                <a href='https://nodejs-blog-rest-api.onrender.com' target='_blank'>Demo</a>
                <a href='https://github.com/Aman-20/nodejs-blog-rest-api.git' target='_blank'>Source</a>
            </div>
        </div>

        <div className={styles.card}>
            
            <img className={styles.cardimg} src="/assets/projects/project6.webp" alt='project' />

            <p className={styles.cardtitle}>IGNOU Result Checker</p>

            <p className={styles.carddesc}>A fast, simple web app to check IGNOU exam results by enrollment number, built with React for a clean, mobile-friendly experience.</p>

            <div className={styles.cardtag}>
                <p>React</p>
                <p>JavaScript</p>
                <p>Proxy/CORS Handling</p>
                <p>API Integration</p>
            </div>

            <div className={styles.cardbtn}>
                <a href='https://ignou-result-checker.vercel.app' target='_blank'>Demo</a>
                <a href='https://github.com/Aman-20/ignou-result-checker.git' target='_blank'>Source</a>
            </div>
        </div>

        </div>
    </section>
  )
}

export default Projects
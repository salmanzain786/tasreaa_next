// import React from 'react'

// import Services from "../Services/Services";
import "./blogs.css";
import BlogCard from "./commonBlogs/BlogCard";
import BusinessBlogs from "./commonBlogs/BusinessBlogs";
import Helmet from 'react-helmet';
import { Container } from "react-bootstrap";
// const serHead = "/images/services_head.svg";

const Blogs = () => {
  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://tasreea.ae/blogs" />
      </Helmet>

       <div className="bg-gradient">
        <div className="container-custom">
          {/* Banner Services Section */}
          <div className="ser-banner">
            <Container className="text-center py-5">
              <h2 className="services-title">Find Blogs</h2>
            
            </Container>
          </div>
        </div>
      </div>

     
        <BlogCard />
        <BusinessBlogs />

        

        
    
       
  
    </>
  );
};

export default Blogs;

import React from "react";
import Layout from "./../components/Layout/Layout";

const About = () => {
  return (
    <Layout title={"About us - Ecommer app"}>
      <div className="row contactus ">
        <div className="col-md-6 ">
          <img
            src="/images/about.jpeg"
            alt="contactus"
            style={{ width: "100%" }}
          />
        </div>
        <div className="col-md-4">
          <p className="text-justify mt-2">
         <h1>About us </h1>
          Welcome to our Ecommerce store, your go-to destination for the latest in technology and electronics.
           We offer a wide range of high-quality products, from laptops and smartphones to televisions, 
           smartwatches, headphones, and more. Our mission is to provide our customers with top-tier gadgets 
           and innovative solutions for both work and entertainment. With a focus on reliability and customer satisfaction, 
           we aim to deliver excellent products that enhance your everyday life. 
           Explore our collection and experience the future of technology, all at your fingertips. Thank you for choosing us!
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default About;
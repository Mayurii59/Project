import Card from "../../components/Card";
import employeeImg from "../../assets/employeCopy.png";
import design from "../../assets/design.png";
import marketing from "../../assets/marketingCopy.png";
// import mc from "../../assets/mcCopy.png";
import md from "../../assets/mdCopy.png";

const Projects = () => {
  return (
    <div className="min-h-screen h-40 bg-gray-100 mt-2">
      {/* 🔹 Card Section */}
      <div className="py-6 px-4  ">
        {/* <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Our Cards</h2> */}
        <h1
          className="text-3xl font-bold bg-gradient-to-r from-black to-blue-600
               bg-clip-text text-transparent text-center mt-2 mb-8  text-gray-800"
        >
          Our Projects
        </h1>
        <div className="flex flex-wrap justify-center gap-6">
          <Card
            image={employeeImg}
            title="Consultation"
            description="Our team analyzes your goals, listens to your challenges, and offers strategic advice to turn your vision into a successful digital solution."
            buttonText="Learn More"
            // navigateTo="/place/hospitals"
          />
          <Card
            image={marketing}
            title="Marketing"
            description="Our marketing strategies focus on increasing brand visibility, engaging customers, and driving meaningful business growth."
            buttonText="Learn more"
            // navigateTo="/place/restaurants"
          />
          <Card
            image={design}
            title="Design"
            description="Our design services focus on creating visually stunning and user-friendly interfaces that enhance the user experience."
            buttonText="Learn more"
            // navigateTo="/place/hotels"
          />
          {/* <Card
            image={mc}
            title="Marketing and Consulation"
            description="We understand your business goals, provide expert consultation, and create effective marketing strategies to help your brand grow and reach the right audience."
            buttonText="Learn more"
            // navigateTo="/place/adventures"
          /> */}
          <Card
            image={md}
            title="Marketing and Design"
            description="We create visually appealing designs and powerful marketing strategies to build strong brand identities and engage the right audience."
            buttonText="Learn more"
            // navigateTo="/place/adventures"
          />
        </div>
      </div>
    </div>
  );
};

export default Projects;

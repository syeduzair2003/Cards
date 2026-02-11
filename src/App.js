import "./App.css";
import "./index.css";
import Card from "./Cards/Card";

const App = () => {
  const jobOpenings = [
    {
      brandLogo:
        "https://www.citypng.com/public/uploads/preview/google-logo-icon-gsuite-hd-701751694791470gzbayltphh.png",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hr",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
      companyName: "Apple",
      datePosted: "2 weeks ago",
      post: "iOS App Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$55/hr",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://images.icon-icons.com/2429/PNG/512/amazon_logo_icon_147320.png",
      companyName: "Amazon",
      datePosted: "1 week ago",
      post: "Cloud Support Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$40/hr",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://static.vecteezy.com/system/resources/previews/055/210/890/non_2x/meta-logo-square-rounded-meta-logo-meta-logo-free-download-free-png.png",
      companyName: "Meta",
      datePosted: "3 days ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$70/hr",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://i.pinimg.com/1200x/9e/a0/1d/9ea01d1a050f773d5f43c0d9362def36.jpg",
      companyName: "Netflix",
      datePosted: "10 days ago",
      post: "Backend API Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$75/hr",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDiQXGMUd-boRykgZmJXW-MG1JD2x8GHwIyw&s",
      companyName: "Microsoft",
      datePosted: "4 weeks ago",
      post: "Software Development Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$60/hr",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://cdn.dribbble.com/userupload/41955427/file/original-204eb614125603e185333e151319b987.png?resize=400x300",
      companyName: "Tesla",
      datePosted: "6 days ago",
      post: "Embedded Systems Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$68/hr",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://blog.logomaster.ai/hs-fs/hubfs/ibm-logo-2.jpg?width=672&height=448&name=ibm-logo-2.jpg",
      companyName: "IBM",
      datePosted: "10 weeks ago",
      post: "Data Analyst",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$35/hr",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://www.portaone.com/wp-content/uploads/2022/09/Logo-Oracle-1.webp",
      companyName: "Oracle",
      datePosted: "8 days ago",
      post: "Database Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$58/hr",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo: "https://static.cdnlogo.com/logos/a/90/adobe.png",
      companyName: "Adobe",
      datePosted: "2 months ago",
      post: "UI/UX Designer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$42/hr",
      location: "Karachi, Pakistan",
    },
  ];

  return (
    <div className="parent">
      {jobOpenings.map(function (elem, index) {
        return (
          <div key={index}>
            <Card
              company={elem.companyName}
              brandLogo={elem.brandLogo}
              date={elem.datePosted}
              post={elem.post}
              tag1={elem.tag1}
              tag2={elem.tag2}
              pay={elem.pay}
              location={elem.location}
            />
          </div>
        );
      })}
    </div>
  );
};

export default App;

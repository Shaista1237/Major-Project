import React, { useEffect, useState, useRef } from "react";
import DonateForm from "./components/DonateForm";
import { io } from "socket.io-client";
import { FaDonate, FaHandsHelping, FaGlobe, FaBook } from "react-icons/fa";
import { Modal, Button, OverlayTrigger, Tooltip } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import "./IWApp.css";



const useCountUp = (target, duration = 1500) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = parseInt(target, 10);
    if (start === end) return;
    const increment = end > start ? 1 : -1;
    const stepTime = Math.max(Math.floor(duration / Math.abs(end - start)), 1);
    const timer = setInterval(() => {
      start += increment;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
};

const ImpactWall = () => {
  const [liveData, setLiveData] = useState({
    donations: 5000000,
    volunteers: 1000,
    reach: 120,
    stories: 250,
  });
  const [darkMode, setDarkMode] = useState(true);
  const [volunteerForm, setVolunteerForm] = useState(false);
  const [volunteerName, setVolunteerName] = useState("");
  const [volunteerEmail, setVolunteerEmail] = useState("");
  const [points, setPoints] = useState(0);
  const [showVolunteerModal, setShowVolunteerModal] = useState(false);
  const [isVolunteer, setIsVolunteer] = useState(false);
  const carouselRef = useRef();

  const donationCount = useCountUp(liveData.donations);
  const volunteerCount = useCountUp(liveData.volunteers);
  const reachCount = useCountUp(liveData.reach);
  const storiesCount = useCountUp(liveData.stories);

  // === Story Modal States ===
  const [selectedStory, setSelectedStory] = useState(null);
  const [showStoryModal, setShowStoryModal] = useState(false);

 // Mock story data (separate content for each story)
const stories = [
  {
    id: 1,
    title: "Story 1: Rebuilding Hope in Kerala",
    beforeImg: "https://i.pinimg.com/1200x/da/a9/93/daa993d245e6ccf4cd2c5420433bbd05.jpg",
    afterImg: "https://i.pinimg.com/1200x/35/c3/0b/35c30b07f39d77aa7d5f74ac02a68a3e.jpg",

    description:
      "After the devastating floods in Kerala, our foundation helped rebuild homes and provided essential kits to over 200 families, restoring their hope and dignity.",
  },
  {
    id: 2,
    title: "Story 2: Empowering Women in Rajasthan",
    beforeImg: "https://i.pinimg.com/1200x/ad/05/f6/ad05f6d194e635fdee5f8849d5119d4d.jpg",
    afterImg: "https://i.pinimg.com/1200x/12/21/0f/12210ffd04d138553185686c7fefc042.jpg",
    description:
      "We launched self-help groups for women artisans in rural Rajasthan, providing them with tools and training to start sustainable businesses.",
  },
  {
    id: 3,
    title: "Story 3: Rebuilding Lives in Palestine",
    beforeImg: "https://i.pinimg.com/736x/b6/91/38/b691382fe88bdce4e10ec7f434e8bd7d.jpg",
    afterImg: "https://i.pinimg.com/736x/ec/26/3d/ec263d4203aa7b73bd29dea474a2289b.jpg",
    description:
      "In war-torn Palestine, our foundation joined local relief teams to rebuild homes, provide clean water, and deliver medical aid — bringing hope back amid the ruins.",

  },
  {
    id: 4,
    title: "Story 4: Feeding the Hungry During COVID-19",
    beforeImg: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPue112T1cZSX5iF9eJt7mH7awLKEBedkvrw&s",
    afterImg: "https://i.pinimg.com/1200x/e9/8a/cc/e98acc79ba39a0dd08ae709027182602.jpg",
    description:
      "During the pandemic lockdown, we distributed over 1 million meals to daily wage workers and homeless individuals across major cities.",
  },
  {
    id: 5,
    title: "Story 5: Clean Water Initiative in Odisha",
    beforeImg: "https://i.pinimg.com/1200x/03/14/39/0314395201f3c3bbb395320049b73eb6.jpg",
    afterImg: "https://i.pinimg.com/1200x/5f/68/87/5f688736483a11fb24cb44d74c3bc67e.jpg",
    description:
      "Our team installed solar-powered water filters in 15 drought-prone villages, providing clean drinking water to thousands of residents.",
  },
  {
    id: 6,
    title: "Story 6: Healing the Earth in Himachal",
    beforeImg: "https://i.pinimg.com/736x/ba/e2/11/bae211cd22d9d659bae95688a98b85c9.jpg",
    afterImg: "https://i.pinimg.com/1200x/06/74/1f/06741f4e29fa189f63ac64caff70e5df.jpg",
    description:
      "Volunteers planted over 50,000 trees in the deforested slopes of Himachal Pradesh, restoring the ecosystem and improving local climate conditions.",
  },
  {
    id: 7,
    title: "Story 7: Disaster Relief in Turkey",
    beforeImg: "https://i.pinimg.com/1200x/9b/32/85/9b328531cc4053489fed3d1f1726ee48.jpg",
    afterImg: "https://i.pinimg.com/1200x/18/ed/47/18ed4799aa9d6ba64466873b01ae607b.jpg",
    description:
      "After the earthquake in Turkey, we partnered with global NGOs to deliver medical aid, temporary shelters, and psychological support to survivors.",
  },
  {
    id: 8,
    title: "Story 8: Reuniting Families in Ukraine",
    beforeImg: "https://picsum.photos/600/400?random=8",
    afterImg: "https://picsum.photos/600/400?random=22",
    description:
      "Our volunteers worked tirelessly in refugee camps to reunite families separated by the war and provide them with essential medical and legal aid.",
  },
  {
    id: 9,
    title: "Story 9: Supporting Farmers in Maharashtra",
    beforeImg: "https://picsum.photos/600/400?random=9",
    afterImg: "https://picsum.photos/600/400?random=23",
    description:
      "We helped struggling farmers adopt organic practices, offered debt-relief guidance, and connected them to direct-to-market opportunities.",
  },
  {
    id: 10,
    title: "Story 10: Restoring Lives After Cyclone Fani",
    beforeImg: "https://picsum.photos/600/400?random=10",
    afterImg: "https://picsum.photos/600/400?random=24",
    description:
      "Following Cyclone Fani’s destruction in coastal Odisha, we rebuilt schools, distributed emergency supplies, and restored local livelihood programs.",
  },
];


  useEffect(() => {
    const socket = io("http://localhost:5000");
    socket.on("dashboardUpdate", (data) => {
      setLiveData(data);
    });
    return () => socket.disconnect();
  }, []);

  const handleVolunteerSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/volunteers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: volunteerName, email: volunteerEmail }),
      });
      const data = await res.json();
      if (data.success) {
        setVolunteerForm(false);
        setVolunteerName("");
        setVolunteerEmail("");
      }
    } catch (err) {
      console.error("Failed to submit volunteer form", err);
    }
  };

  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  const triviaQuestion = {
    question: "Which is the primary goal of our foundation?",
    options: [
      "Education support",
      "Crisis relief",
      "Animal welfare",
      "Space research",
    ],
    answer: "Crisis relief",
  };

  const [selectedOption, setSelectedOption] = useState("");
  const [triviaMsg, setTriviaMsg] = useState("");

  const handleTrivia = () => {
    if (selectedOption === triviaQuestion.answer) {
      setPoints(points + 100);
      setTriviaMsg("Correct! +100 points added to donation.");
    } else {
      setTriviaMsg("Incorrect. Try again!");
    }
    setTimeout(() => setTriviaMsg(""), 3000);
  };

  return (
    <div className={`impact-wall ${darkMode ? "dark" : "light"}`}>
      {/* === Theme Toggle === */}
      <div className="toggle-mode">
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "🌞 Light" : "🌙 Dark"}
        </button>
      </div>

      {/* === Header === */}
      <header className="impact-header">
        <h1>Crisis Support Impact Wall</h1>
        <p>Track donations, volunteers, and global impact in real-time</p>
      </header>

      {/* === 2x2 Dashboard === */}
      <section className="dashboard-2x2">
        <div className="grid-card">
          <FaDonate className="grid-icon" />
          <h2>{donationCount.toLocaleString()}</h2>
          <p>Total Donations (₹)</p>
        </div>
        <div className="grid-card">
          <FaHandsHelping className="grid-icon" />
          <h2>{volunteerCount.toLocaleString()}</h2>
          <p>Volunteers</p>
        </div>
        <div className="grid-card">
          <FaGlobe className="grid-icon" />
          <h2>{reachCount}+</h2>
          <p>Countries Reached</p>
        </div>
        <div className="grid-card">
          <FaBook className="grid-icon" />
          <h2>{storiesCount}</h2>
          <p>Impact Stories</p>
        </div>
      </section>

      {/* === Donation & Volunteer Forms === */}
      <section className="form-section form-spaced">
        <div className="form-card">
          <h3>Make a Donation</h3>
          <DonateForm />
        </div>
        <div className="form-card">
          {!volunteerForm ? (
            <>
              <p>Would you like to volunteer?</p>
              <button
                className="btn-action"
                onClick={() => setVolunteerForm(true)}
              >
                Yes
              </button>
            </>
          ) : (
            <form onSubmit={handleVolunteerSubmit}>
              <label>Name</label>
              <input
                type="text"
                value={volunteerName}
                onChange={(e) => setVolunteerName(e.target.value)}
                required
              />
              <label>Email</label>
              <input
                type="email"
                value={volunteerEmail}
                onChange={(e) => setVolunteerEmail(e.target.value)}
                required
              />
              <button className="btn-action">Submit</button>
            </form>
          )}
        </div>
      </section>

      {/* === Trivia Section === */}
      <section className="trivia-section">
        <h3>Earn Donation Points by Answering!</h3>
        <p>{triviaQuestion.question}</p>
        <div className="trivia-options">
          {triviaQuestion.options.map((opt, i) => (
            <button
              key={i}
              className="btn-option"
              onClick={() => setSelectedOption(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
        <button className="btn-submit" onClick={handleTrivia}>
          Submit Answer
        </button>
        {triviaMsg && <p className="trivia-msg">{triviaMsg}</p>}
        <p>Current Points: {points}</p>
      </section>

      {/* === Global Stories Carousel === */}
      <section className="stories-carousel">
        <h3>Global Impact Stories</h3>
        <div className="carousel-wrapper">
          <button className="carousel-btn left" onClick={() => scrollCarousel("left")}>
            &lt;
          </button>
          <div className="carousel-container" ref={carouselRef}>
            {stories.map((story) => (
              <div
                key={story.id}
                className="story-card"
                onClick={() => {
                  setSelectedStory(story);
                  setShowStoryModal(true);
                }}
              >
                <img src={story.afterImg} alt={story.title} />
                <h4>{story.title}</h4>
                <p>{story.description}</p>
              </div>
            ))}
          </div>
          <button className="carousel-btn right" onClick={() => scrollCarousel("right")}>
            &gt;
          </button>
        </div>
      </section>

      {/* === Story Modal (Before vs After) === */}
      {selectedStory && (
        <Modal
          show={showStoryModal}
          onHide={() => setShowStoryModal(false)}
          centered
          size="lg"
        >
          <Modal.Header closeButton>
            <Modal.Title>{selectedStory.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="row">
              <div className="col-md-6 text-center">
                <h5>Before Crisis</h5>
                <img
                  src={selectedStory.beforeImg}
                  alt="Before Crisis"
                  className="img-fluid rounded mb-3"
                />
              </div>
              <div className="col-md-6 text-center">
                <h5>After Crisis</h5>
                <img
                  src={selectedStory.afterImg}
                  alt="After Crisis"
                  className="img-fluid rounded mb-3"
                />
              </div>
            </div>
            <p className="text-muted">{selectedStory.description}</p>
          </Modal.Body>
        </Modal>
      )}

      {/* === Floating Volunteer Badge === */}
      <OverlayTrigger
        placement="left"
        overlay={
          <Tooltip id="volunteer-tooltip">
            {isVolunteer ? "You’re a Volunteer ✅" : "Join as Volunteer 🚀"}
          </Tooltip>
        }
      >
        <button
          className={`volunteer-badge ${isVolunteer ? "green" : "red"}`}
          onClick={() => setShowVolunteerModal(true)}
        >
          🤝
        </button>
      </OverlayTrigger>

      {/* === Volunteer Modal === */}
      <Modal
        show={showVolunteerModal}
        onHide={() => setShowVolunteerModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {isVolunteer ? "You’re a Volunteer!" : "Join as a Volunteer"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {!isVolunteer ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setIsVolunteer(true);
                setShowVolunteerModal(false);
              }}
            >
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" required />
              </div>
              <Button variant="success" type="submit" className="w-100">
                Join Now
              </Button>
            </form>
          ) : (
            <div className="text-center">
              <h5 className="text-success mb-3">
                Thank you for joining us! 💚
              </h5>
              <Button
                variant="outline-success"
                onClick={() => setShowVolunteerModal(false)}
              >
                Close
              </Button>
            </div>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
};


export default ImpactWall;

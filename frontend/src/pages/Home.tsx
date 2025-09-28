import Hero from "../components/Hero.tsx";
import LatestCollection from "../components/LatestCollection.tsx";
import BestSeller from "../components/BestSeller.tsx";
import OurPolicy from "../components/OurPolicy.tsx";
import NewslatterBox from "../components/NewslatterBox.tsx";

const Home = () => {
    return (
        <div>
            <Hero />
            <LatestCollection />
            <BestSeller />
            <OurPolicy />
            <NewslatterBox />
        </div>
    );
};

export default Home;
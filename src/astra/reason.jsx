import "../App.css";
import r1 from '../assets/tv.png';
import r2 from '../assets/watch.png';
import r3 from '../assets/theatre.jpg';
import r4 from '../assets/kids.jpg';
import r5 from '../assets/8k.jpg';
import r6 from '../assets/Download.png'

const Reason = () => {
  return (
    <div className="reason">
      <h2 id="join">More reasons to join</h2>
            <div className="skills-container">
                <div className="skill-items">
                    <img src= {r1} alt="tv" width={'150px'} />
                    <h2>Enjoy on your TV</h2>
                    <p>Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.</p>
                    <span className="stars">★★★★☆</span>
                </div>
                <div className="skill-items">
                    <img src= {r6} alt="dwd" width={'130px'} />
                    <h2>Download your shows</h2>
                    <p>Save your favourites easily and always have something to watch.</p>
                    <span className="stars">★★★★☆</span>
                </div>
                <div className="skill-items">
                    <img src= {r2} alt="watch" width={'130px'} />
                    <h2>Watch everywhere</h2>
                    <p>Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.</p>
                    <span className="stars">★★★☆☆</span>
                </div>
                <div className="skill-items">
                    <img src= {r4} alt="kids" width={'130px'} />
                    <h2>Create profiles for kids</h2>
                    <p>Send kids on adventures with their favourite characters in a space made just for them.</p>
                    <span className="stars">★★★★☆</span>
                </div>
                <div className="skill-items">
                    <img src= {r5} alt="8k" width={'150px'} />
                    <h2>Ultra HD & 8K Viewing</h2>
                    <p>Experience crystal-clear visuals with our 8K Ultra HD streaming.</p>
                    <span className="stars">★★★☆☆</span>
                </div>
                <div className="skill-items">
                    <img src= {r3} alt="cin" width={'150px'} />
                    <h2>Cinematic Experience</h2>
                    <p>Immerse yourself in a true theatre-like experience from the comfort of your home.</p>
                    <span className="stars">★★★★☆</span>
                </div>
            </div>
      </div>
  )
}
export default Reason;

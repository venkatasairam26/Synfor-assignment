import './slider.css';

const Slider = () => (
    <div className='slider'>
        <div className='text-sec'>
            <h3>Hot Recipes</h3>
            <h2>Spicy delicious <br />
                chicken wings
            </h2>
            <p>
                lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
                ut labore et dolore magna aliqua. Ut enim ad minim
            </p>
            <div className='time-ingredients'>
                <div className='time-cont'>
                    <p>30 Minutes</p></div>

                <div className='ingredients'>
                    <p>chicken</p>
                </div>
            </div>
            <div>
                <div className='profile'>
                    <div className='profile-cont'>
                        <img src="/profile.png" alt="profile" />
                        <div className='profile-text'>
                            <p className='name'>John Smith</p>
                            <p>15 Mar 2022</p>
                        </div>
                    </div>
                    <button className='recipe-btn'>view Recipes</button>
                </div>
            </div>
        </div>
        <div className='img-sec'>
            <img src="/baked-chicken-wings-asian.jpg" alt="baked-chicken" />
        </div>
    </div>
)

export default Slider
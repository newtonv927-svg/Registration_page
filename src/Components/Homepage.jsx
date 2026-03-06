import './Homepage.css';

function Homepage({ user, logout }) {
  return (
    <div className="home-container">
      <h1 className="home-card">
        Welcome, {user.firstName} {user.lastName} 🎉 WHERE DREAMS BECOME TRUE💫⏭️▶️⏮️
      </h1>
      <img src="src/Components/audiRS6.jpg" width="500" height="300" alt="audi" />
      <img src="src/Components/img/picha 2.jpg" width="500" height="300" alt="picha 2" />
      <img src="src/Components/img/picha 1.jpg" width="500" height="300" alt="picha 1" />
      <img src="src/Components/img/download (7).jpg" width="500" height="300" alt="download (7)" />
      <img src="src/Components/img/download (8).jpg"width="500" height="300" alt="download (8)" />
      
      <h2 className="home-card">Your registration was successful! 🚀</h2>

      <p className="mb-6">You have successfully logged in.</p>
            

      <button
        onClick={logout}
        className="home-btn"
      >
        Logout
      </button>
    </div>
  );
}

export default Homepage;
const Navigation = () => {
  return (
    <div>
      <nav>
        <div className="logo">
          InsightMeet
          <img src="/images/logo.png" alt="" />
        </div>

        <ul>
          <li href="#">about</li>
          <li href="#">contact</li>
        </ul>

        <button>login </button>
      </nav>
    </div>
  );
};

export default Navigation;

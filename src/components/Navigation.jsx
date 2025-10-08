const Navigation = () => {
  return (
    <div className="mt-3">
      <nav className="flex items-center justify-between p-4" >
        <div className="logo">
          <h1 className="text-3xl pl-4  font-medium">InsightMeet</h1>
          <img src="/images/logo.png" alt="" />
        </div>

        <ul className="flex space-x-3 text-xl">
          
          <a className="flex" href="#">about</a>
          <br/>
          <a className="flex" href="#">home</a>
        </ul>

        <button className="bg-red-400 ">login </button>
      </nav>
    </div>
  );
};

export default Navigation;

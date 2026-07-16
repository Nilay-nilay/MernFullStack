const Account = () => {

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="min-h-screen flex justify-center items-center">

      <div className="border p-8 rounded-lg shadow-lg">

        <h1 className="text-3xl font-bold mb-5">
          My Account
        </h1>


        {
          user ? (
            <>
              <p className="text-xl">
                Name: {user.name}
              </p>

              <p className="text-xl">
                Email: {user.email}
              </p>
            </>
          )
          :
          (
            <p>
              Please Login
            </p>
          )
        }


      </div>

    </div>
  );
};


export default Account;
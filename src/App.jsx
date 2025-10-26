/* File: App.jsx located in RootFolder/src/ */
import { useState } from "react";

function App() {
  // Initialize states for input and select fields
  const [InputData, setInputData] = useState({
    userCountry: "" // for select field
  });

  // Handle input and select changes dynamically
  const onChangeInputData = (event) => {
    setInputData({ ...InputData, [event.target.name]: event.target.value });
  };

  // When form is submitted
  const handleForm = (event) => {
    event.preventDefault(); // avoid page reload
    console.log("Form Submitted");
    console.log("User Country:", InputData.userCountry);
  };

  return (
    <div>
      <form onSubmit={handleForm}>
        {/* Controlled Select Field */}
        <select
          name="userCountry" id="userCountry"
          value={InputData.userCountry}
          onChange={onChangeInputData}
        >
          <option value="">Select your country</option>
          <option value="Pakistan">Pakistan</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
          <option value="UK">United Kingdom</option>
        </select>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
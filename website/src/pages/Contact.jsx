import { useState } from "react";

function Contact() {
  const [showMsg, setShowMsg] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setShowMsg(true);

    // Clear form
    e.target.reset();

    // Hide popup after 3 sec
    setTimeout(() => {
      setShowMsg(false);
    }, 3000);
  };

  return (
    <div className="contact">
      <h1>Contact US</h1>
      <h3>ANY QUERIES YOU CAN CONTACT US</h3>

      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" required />

        <label>Email:</label>
        <input type="email" required />

        <label>Phone:</label>
        <input type="tel" required />

        <label>Message:</label>
        <textarea rows="4" required></textarea>

        <button type="submit">Submit</button>
      </form>

      {showMsg && (
        <div className="popup">
          Thank you! Your message has been submitted.We will update you soon.
        </div>
      )}
    </div>
  );
}

export default Contact;
window.onload = function () {
  setTimeout(() => {
    let name = prompt("Hi 👋 What is your name?");

    if (name && name.trim() !== "") {
      alert(
        "Welcome " + name + " 🌟\n\n" +
        "Thank you for visiting my website 💻✨\n\n" +
        "I hope you enjoy exploring it.\n" +
        "Have a great day! 😊"
      );
    } else {
      alert(
        "Welcome 🌟\n\n" +
        "Thank you for visiting my website 💻✨\n\n" +
        "I hope you enjoy your time here 😊"
      );
    }
  }, 800);
};
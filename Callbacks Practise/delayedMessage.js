function delayedMessage(message, delay, callback) {
  setTimeout(() => {
    console.log(message);
    if (callback) {
      callback();
    }
  }, delay);
}

// Example usage:
delayedMessage("This prints after 2 seconds.", 2000, () => {
  console.log("Callback executed: Message has been printed!");
});

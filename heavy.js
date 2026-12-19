// Simulates a heavy synchronous script blocking initial page render
const start = Date.now();
while (Date.now() - start < 400) {
  // Artificial main-thread work
}
console.log("Analytics & widgets loaded.");

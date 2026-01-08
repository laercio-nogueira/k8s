let count = 0;
const totalSeconds = 10 * 60; // 10 minutos

const intervalId = setInterval(() => {
  count++;
  console.log(`Mensagem ${count} - ${new Date().toLocaleTimeString()}`);

  if (count >= totalSeconds) {
    clearInterval(intervalId);
    console.log("Fim dos 10 minutos!");
  }
}, 1000);
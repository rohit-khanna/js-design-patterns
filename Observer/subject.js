function Subject() {
  const observerList = {};
  var currentTime;

  setInterval(() => {
    currentTime = new Date().toUTCString();
    notify();
  }, 1000);

  function subscribe(observerId, fn) {
    console.log("Adding", observerId);
    observerList[observerId] = fn;
  }

  function unsubscribe(observerId) {
    console.log("removing", observerId);
    delete observerList[observerId];
  }

  function notify() {
    Object.values(observerList).forEach((fn) => fn(currentTime));
  }

  return {
    subscribe,
    unsubscribe,
  };
}

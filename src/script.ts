const counters = document.querySelectorAll(
  '.counter',
) as NodeListOf<HTMLElement>;
const duration = 300;

counters.forEach(counter => {
  const target = parseInt(counter.getAttribute('data-step') || '0', 10);
  let count = 0;

  // Calculate increment once
  const increment = target / duration;

  const updateCounter = () => {
    count += increment;

    if (count < target) {
      counter.innerText = Math.floor(count).toString();
      setTimeout(updateCounter, 10);
    } else {
      counter.innerText = target.toString();
    }
  };
  updateCounter();
});

const heading = document.getElementById('heading') as HTMLHeadingElement;
setTimeout(() => {
  heading.innerText = 'You are FIT!';
}, 1000);

const statusText = document.querySelector('#statusText');
const pauseButton = document.querySelector('#pauseButton');
const checkNow = document.querySelector('#checkNow');
const activityList = document.querySelector('#activityList');
const matchCount = document.querySelector('#matchCount');

let paused = false;

pauseButton.addEventListener('click', () => {
  paused = !paused;
  statusText.textContent = paused ? 'Paused' : 'Watching';
  pauseButton.textContent = paused ? 'Resume monitor' : 'Pause monitor';
  pauseButton.style.background = paused ? '#283448' : '#6d5dfc';
});

checkNow.addEventListener('click', () => {
  if (paused) return;
  const item = document.createElement('div');
  item.className = 'activity';
  item.innerHTML = '<span class="activity-icon">✓</span><div><strong>Roommates board checked</strong><p>No new matches found</p></div><time>Just now</time>';
  activityList.prepend(item);
  while (activityList.children.length > 4) activityList.lastElementChild.remove();
});

document.querySelector('#settingsButton').addEventListener('click', () => {
  alert('Settings panel coming next — this prototype is ready to connect to the live monitor.');
});

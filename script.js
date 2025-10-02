// js/script.js
function parseNames(input) {
  if (!input) return [];
  // split by newline or comma, then trim and filter empties
  return input
    .split(/\r?\n|,/)
    .map(s => s.trim())
    .filter(Boolean);
}

function shuffleArray(arr) {
  // Fisher-Yates shuffle for good randomness
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function createTeams(shuffledNames, teamSize = 4) {
  const teams = [];
  const numberOfTeams = Math.ceil(shuffledNames.length / teamSize);
  for (let t = 0; t < numberOfTeams; t++) {
    const start = t * teamSize;
    const slice = shuffledNames.slice(start, start + teamSize);
    teams.push(slice);
  }
  return teams;
}

function renderTeams(teams, containerEl) {
  containerEl.innerHTML = '';
  teams.forEach((team, idx) => {
    const teamDiv = document.createElement('div');
    teamDiv.className = 'team';
    const title = document.createElement('h3');
    title.textContent = `Team ${idx + 1} (${team.length})`;
    teamDiv.appendChild(title);

    const ul = document.createElement('ul');
    team.forEach(p => {
      const li = document.createElement('li');
      li.textContent = p;
      ul.appendChild(li);
    });
    teamDiv.appendChild(ul);
    containerEl.appendChild(teamDiv);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('playerNames');
  const btn = document.getElementById('shuffleButton');
  const clearBtn = document.getElementById('clearButton');
  const teamsContainer = document.getElementById('teamsContainer');
  const summary = document.getElementById('summary');

  btn.addEventListener('click', () => {
    const names = parseNames(input.value);

    if (names.length === 0) {
      alert('Please enter player names (one per line or comma separated).');
      return;
    }

    const shuffled = shuffleArray(names);
    const teams = createTeams(shuffled, 4); // 4 players per team

    // update summary
    summary.textContent = `Players: ${names.length} — Teams created: ${teams.length} (up to 4 players per team).`;
    renderTeams(teams, teamsContainer);
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    teamsContainer.innerHTML = '';
    summary.textContent = '';
  });
});

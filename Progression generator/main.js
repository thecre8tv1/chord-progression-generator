document.addEventListener('DOMContentLoaded', () => {
  const generateBtn = document.getElementById('generate-btn');
  const progressionDisplay = document.getElementById('progression-display');

  // Define the chords available in each key
  const keys = {
    'C': ['C', 'Dm', 'Em', 'F', 'G', 'Am'],
    'G': ['G', 'Am', 'Bm', 'C', 'D', 'Em'],
    'D': ['D', 'Em', 'F#m', 'G', 'A', 'Bm'],
    'A': ['A', 'Bm', 'C#m', 'D', 'E', 'F#m'],
    'E': ['E', 'F#m', 'G#m', 'A', 'B', 'C#m']
  };

  // Common chord progression patterns (using array indices: 0=I, 3=IV, 4=V, 5=vi)
  const patterns = [
    [0, 4, 5, 3], // I-V-vi-IV
    [0, 3, 4, 5], // I-IV-V-vi
    [5, 3, 0, 4], // vi-IV-I-V
    [0, 5, 3, 4]  // I-vi-IV-V
  ];

  function generateProgression() {
    // 1. Pick a random key
    const keyNames = Object.keys(keys);
    const randomKeyName = keyNames[Math.floor(Math.random() * keyNames.length)];
    const chordsInKey = keys[randomKeyName];

    // 2. Pick a random pattern
    const randomPattern = patterns[Math.floor(Math.random() * patterns.length)];

    // 3. Build the progression string
    const progression = randomPattern.map(index => chordsInKey[index]).join(' - ');
    
    // 4. Display the result
    progressionDisplay.textContent = progression;
  }

  // Event listener for the button
  generateBtn.addEventListener('click', generateProgression);

  // Generate a progression on first load
  generateProgression();
});

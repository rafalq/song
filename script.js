function generateLyrics() {
  const lyricsContainer = document.getElementById("lyrics");

  for (let i = 99; i >= 0; i--) {
    const verse = document.createElement("div");
    verse.className = "verse";

    if (i > 0) {
      const bottles = i === 1 ? "bottle" : "bottles";
      const nextBottles = i - 1 === 1 ? "bottle" : "bottles";
      const nextCount = i - 1 === 0 ? "no more" : i - 1;

      verse.innerHTML = `
                        <span class="bottle-count">${i} ${bottles} of beer on the wall</span>, ${i} ${bottles} of beer.<br>
                        Take one down and pass it around, <span class="bottle-count">${nextCount} ${nextBottles} of beer on the wall</span>.
                    `;
    } else {
      verse.innerHTML = `
                        <span class="bottle-count">No more bottles of beer on the wall</span>, no more bottles of beer.<br>
                        Go to the store and buy some more, <span class="bottle-count">99 bottles of beer on the wall</span>.
                    `;
    }

    lyricsContainer.appendChild(verse);
  }
}

generateLyrics();

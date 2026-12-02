// Create type aliases for Movie and Song
type Movie = { title: string; director: string };
type Song = { title: string; artist: string };

// Create the getMediaInfo function
function getMediaInfo(media: Movie | Song ){
    if ('director' in media) {
        return `Movie: ${media.title} directed by ${media.director}`;
    }
    return `Song: ${media.title} by ${media.artist}`;
}

// Create the processValue function
function processValue(value: string | Date ){
   if (value instanceof Date) {
        return value.getFullYear();
    }
    return value.length;
}

// Create test data
const movie1 = { title: "Inception", director: "Christopher Nolan" };
const song1 = { title: "Bohemian Rhapsody", artist: "Queen" };
const movie2 = { title: "The Matrix", director: "The Wachowskis" };
const song2 = { title: "Imagine", artist: "John Lennon" };
const testDate = new Date("2023-12-25");
const testString = "TypeScript";

// Print the outputs
console.log(getMediaInfo(movie1));
console.log(getMediaInfo(song1));
console.log(getMediaInfo(movie2));
console.log(getMediaInfo(song2));
console.log(processValue(testDate));
console.log(processValue(testString));
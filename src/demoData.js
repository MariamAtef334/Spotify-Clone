// Local sample data so the interface can be explored without a Spotify account.
// It only stands in for the Spotify API when no token is present.

// Covers are drawn as inline SVG gradients, so the demo carries no image files
// and nothing depends on an outside host.
const palettes = {
  midnight: ["#202c56", "#783cbe"],
  vinyl: ["#0a3c32", "#28a078"],
  sunset: ["#5a1e28", "#dc6e46"],
  deepblue: ["#141e3c", "#3c8cc8"],
  orchid: ["#3c1446", "#c850a0"],
  mono: ["#1e1e1e", "#787878"],
  honey: ["#46280a", "#e6aa3c"],
  lagoon: ["#0a2846", "#5ac8dc"],
  rose: ["#32141a", "#b4325a"],
  moss: ["#192319", "#6eaa5a"],
};

function coverArt(key) {
  const [from, to] = palettes[key] || palettes.midnight;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">` +
    `<defs>` +
    `<linearGradient id="g" x1="0" y1="0" x2="0.3" y2="1">` +
    `<stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/>` +
    `</linearGradient>` +
    `<radialGradient id="r" cx="0.35" cy="0.3" r="0.65">` +
    `<stop offset="0" stop-color="#ffffff" stop-opacity="0.32"/>` +
    `<stop offset="1" stop-color="#ffffff" stop-opacity="0"/>` +
    `</radialGradient>` +
    `</defs>` +
    `<rect width="400" height="400" fill="url(#g)"/>` +
    `<rect width="400" height="400" fill="url(#r)"/>` +
    `</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const audioPool = [
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
];

const trackTitles = [
  "Golden Hour", "Paper Planes", "Late Night Drive", "Blue Room",
  "Static Bloom", "Cairo Nights", "Slow Motion", "Undercurrent",
  "Neon Garden", "Half Light", "Open Road", "Afterglow",
];

const source = [
  { id: "demo-midnight", name: "Midnight Drive", cover: "midnight", artist: "Nour Zaki", count: 6 },
  { id: "demo-vinyl", name: "Vinyl Sessions", cover: "vinyl", artist: "The Cairo Tapes", count: 5 },
  { id: "demo-sunset", name: "Sunset Roadtrip", cover: "sunset", artist: "Omar Farid", count: 6 },
  { id: "demo-deepblue", name: "Deep Blue", cover: "deepblue", artist: "Layla Hassan", count: 5 },
  { id: "demo-orchid", name: "Orchid Room", cover: "orchid", artist: "Mira Adel", count: 4 },
  { id: "demo-mono", name: "Monochrome", cover: "mono", artist: "Ziad Nabil", count: 5 },
  { id: "demo-honey", name: "Honey & Gold", cover: "honey", artist: "Salma Riad", count: 4 },
  { id: "demo-lagoon", name: "Lagoon", cover: "lagoon", artist: "Hassan Fouad", count: 5 },
  { id: "demo-rose", name: "Rose Static", cover: "rose", artist: "Nour Zaki", count: 4 },
  { id: "demo-moss", name: "Moss & Morning", cover: "moss", artist: "The Cairo Tapes", count: 5 },
];

function albumFor(item) {
  return {
    id: `${item.id}-album`,
    name: item.name,
    album_type: "album",
    total_tracks: item.count,
    release_date: "2025-03-14",
    images: [{ url: coverArt(item.cover), height: 400, width: 400 }],
    artists: [{ id: `${item.id}-artist`, name: item.artist }],
  };
}

export const demoPlaylists = source.map((item) => ({
  id: item.id,
  name: item.name,
  images: albumFor(item).images,
  tracks: { total: item.count },
}));

export const demoFeatured = demoPlaylists.slice(0, 6);

export function demoTracksFor(playlistId) {
  const item = source.find((entry) => entry.id === playlistId) || source[0];
  const album = albumFor(item);
  return Array.from({ length: item.count }, (_, index) => ({
    track: {
      id: `${item.id}-track-${index}`,
      name: trackTitles[index % trackTitles.length],
      duration_ms: 180000 + index * 9000,
      preview_url: audioPool[index % audioPool.length],
      artists: album.artists,
      album,
    },
  }));
}

export const demoRelatedArtists = source.slice(0, 6).map((item, index) => ({
  id: `${item.id}-artist`,
  name: item.artist,
  followers: { total: 128000 + index * 41500 },
  images: [{ url: coverArt(item.cover) }, { url: coverArt(item.cover) }, { url: coverArt(item.cover) }],
}));

export const demoUser = { display_name: "Demo listener", images: [] };

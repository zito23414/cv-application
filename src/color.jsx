export default function getRandomColor() {
  const colors = [
    "#8be9fd",
    "#a78bfa",
    "#f472b6",
    "#facc15",
    "#86efac",
    "#fb923c",
  ];

  return colors[Math.floor(Math.random() * colors.length)];
}

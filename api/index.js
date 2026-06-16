export default function handler(req, res) {
  res.status(200).json({
    status: "online",
    name: "YASS Downloader - Spotify",
    message: "API is running"
  });
}
